import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Character, GameState, Quest, QuestCategory, QuestDifficulty, RewardTier, INITIAL_STATS, CharacterClass } from '../types';
import { DIFFICULTY_XP, CLASS_BONUSES, REWARD_CHANCE_BASE, REWARD_TIER_WEIGHTS, getLevelFromXP } from '../constants';

interface GameContextType extends GameState {
  createCharacter: (name: string, title: string, charClass: CharacterClass) => void;
  addQuest: (quest: Omit<Quest, 'id' | 'createdAt' | 'completed' | 'failed'>) => void;
  completeQuest: (id: string) => void;
  deleteQuest: (id: string) => void;
  claimReward: () => void;
  closeLevelUp: () => void;
  setView: (view: GameState['view']) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'rpg_quest_data_v1';

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<GameState>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : {
      character: null,
      quests: [],
      inventory: [],
      view: 'active',
      isLevelUp: false,
      pendingReward: null
    };
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const createCharacter = (name: string, title: string, charClass: CharacterClass) => {
    const newChar: Character = {
      name,
      title,
      class: charClass,
      stats: { ...INITIAL_STATS },
      xp: 0,
      hp: 100 + (INITIAL_STATS.Vitality * 5),
      mp: 50 + (INITIAL_STATS.Wisdom * 3),
      gold: 0,
      streak: 0,
      lastLoginDate: new Date().toISOString().split('T')[0]
    };

    // Apply class bonuses to base stats
    if (charClass === CharacterClass.WARRIOR) newChar.stats.Vitality += 5;
    if (charClass === CharacterClass.SCHOLAR) newChar.stats.Wisdom += 5;
    if (charClass === CharacterClass.MERCHANT) newChar.stats.Fortune += 5;
    if (charClass === CharacterClass.DIPLOMAT) newChar.stats.Charisma += 5;
    if (charClass === CharacterClass.ADVENTURER) {
      newChar.stats.Vitality += 2;
      newChar.stats.Wisdom += 2;
      newChar.stats.Fortune += 2;
      newChar.stats.Charisma += 2;
    }

    setState(prev => ({ ...prev, character: newChar, view: 'active' }));
  };

  const addQuest = (questData: Omit<Quest, 'id' | 'createdAt' | 'completed' | 'failed'>) => {
    const newQuest: Quest = {
      ...questData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      completed: false,
      failed: false
    };
    setState(prev => ({ ...prev, quests: [newQuest, ...prev.quests] }));
  };

  const calculateRewards = (quest: Quest, char: Character) => {
    // 1. Calculate XP
    let xp = DIFFICULTY_XP[quest.difficulty];
    
    // Class Bonus
    const classBonus = CLASS_BONUSES[char.class]?.[quest.category];
    if (classBonus) xp *= classBonus;
    if (char.class === CharacterClass.ADVENTURER) xp *= 1.05;

    // Streak Bonus (simplified)
    const streakBonus = Math.min(char.streak * 0.1, 1.0); // +10% per day up to 100%
    xp = Math.floor(xp * (1 + streakBonus));

    // 2. Gold
    let gold = Math.floor(xp * 0.5 * (char.stats.Fortune / 10));

    // 3. Loot Roll
    let lootTier: RewardTier = RewardTier.NONE;
    const roll = Math.random();
    // Modifiers based on diff
    let chance = REWARD_CHANCE_BASE;
    if (quest.difficulty === QuestDifficulty.TRIVIAL) chance -= 0.2;
    if (quest.difficulty === QuestDifficulty.HARD) chance += 0.1;
    if (quest.difficulty === QuestDifficulty.EPIC) chance += 0.2;
    if (quest.difficulty === QuestDifficulty.LEGENDARY) chance = 1.0;
    
    // Fortune stat modifier
    chance += (char.stats.Fortune - 10) * 0.005;

    if (Math.random() < chance) {
      const lootRoll = Math.random();
      let cumulative = 0;
      for (const [tier, weight] of Object.entries(REWARD_TIER_WEIGHTS)) {
        cumulative += weight;
        if (lootRoll <= cumulative) {
          lootTier = tier as RewardTier;
          break;
        }
      }
    }

    return { xp, gold, lootTier };
  };

  const completeQuest = (id: string) => {
    const quest = state.quests.find(q => q.id === id);
    if (!quest || !state.character) return;

    const { xp, gold, lootTier } = calculateRewards(quest, state.character);
    
    const oldLevel = getLevelFromXP(state.character.xp);
    const newXP = state.character.xp + xp;
    const newLevel = getLevelFromXP(newXP);
    const isLevelUp = newLevel > oldLevel;

    setState(prev => {
        if (!prev.character) return prev;
        
        // Update Stats on Level Up
        let newStats = { ...prev.character.stats };
        if (isLevelUp) {
            newStats.Vitality += 1;
            newStats.Wisdom += 1;
            newStats.Fortune += 1;
            newStats.Charisma += 1;
        }

        return {
            ...prev,
            quests: prev.quests.map(q => q.id === id ? { ...q, completed: true, completedAt: new Date().toISOString() } : q),
            character: {
                ...prev.character,
                xp: newXP,
                gold: prev.character.gold + gold,
                stats: newStats,
                hp: isLevelUp ? 100 + (newStats.Vitality * 5) : prev.character.hp
            },
            isLevelUp: isLevelUp,
            pendingReward: lootTier !== RewardTier.NONE ? lootTier : null
        };
    });
  };

  const deleteQuest = (id: string) => {
    setState(prev => ({ ...prev, quests: prev.quests.filter(q => q.id !== id) }));
  };

  const claimReward = () => {
    setState(prev => ({ ...prev, pendingReward: null }));
  };

  const closeLevelUp = () => {
    setState(prev => ({ ...prev, isLevelUp: false }));
  };

  const setView = (view: GameState['view']) => {
    setState(prev => ({ ...prev, view }));
  };

  return (
    <GameContext.Provider value={{ ...state, createCharacter, addQuest, completeQuest, deleteQuest, claimReward, closeLevelUp, setView }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error("useGame must be used within a GameProvider");
  return context;
};