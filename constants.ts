import { CharacterClass, QuestDifficulty, QuestCategory, RewardTier } from './types';

// XP Values
export const DIFFICULTY_XP: Record<QuestDifficulty, number> = {
  [QuestDifficulty.TRIVIAL]: 10,
  [QuestDifficulty.EASY]: 25,
  [QuestDifficulty.MEDIUM]: 50,
  [QuestDifficulty.HARD]: 100,
  [QuestDifficulty.EPIC]: 200,
  [QuestDifficulty.LEGENDARY]: 500,
};

// Reward Chances (Base)
export const REWARD_CHANCE_BASE = 0.7; // 70% chance

export const REWARD_TIER_WEIGHTS = {
  [RewardTier.COMMON]: 0.50,
  [RewardTier.UNCOMMON]: 0.30,
  [RewardTier.RARE]: 0.15,
  [RewardTier.EPIC]: 0.04,
  [RewardTier.LEGENDARY]: 0.01,
};

// Class Bonuses (Multiplier for XP)
export const CLASS_BONUSES: Record<CharacterClass, Partial<Record<QuestCategory, number>>> = {
  [CharacterClass.WARRIOR]: { [QuestCategory.HEALTH]: 1.2 },
  [CharacterClass.SCHOLAR]: { [QuestCategory.INTELLIGENCE]: 1.2 },
  [CharacterClass.MERCHANT]: { [QuestCategory.MONEY]: 1.2 },
  [CharacterClass.DIPLOMAT]: { [QuestCategory.RELATIONSHIPS]: 1.2 },
  [CharacterClass.ADVENTURER]: { 
    [QuestCategory.HEALTH]: 1.05,
    [QuestCategory.INTELLIGENCE]: 1.05,
    [QuestCategory.MONEY]: 1.05,
    [QuestCategory.RELATIONSHIPS]: 1.05,
   },
};

export const CATEGORY_COLORS: Record<QuestCategory, string> = {
  [QuestCategory.HEALTH]: 'text-red-700 border-red-800/30',
  [QuestCategory.INTELLIGENCE]: 'text-blue-700 border-blue-800/30',
  [QuestCategory.MONEY]: 'text-amber-700 border-amber-800/30',
  [QuestCategory.RELATIONSHIPS]: 'text-purple-700 border-purple-800/30',
  [QuestCategory.GENERAL]: 'text-stone-700 border-stone-800/30',
};

// Level Curve: n^2 * 50 + n * 50
export const getLevelFromXP = (xp: number): number => {
  let level = 1;
  while (true) {
    const xpReq = (level * level * 50) + (level * 50);
    if (xp < xpReq) return level;
    level++;
  }
};

export const getXPForLevel = (level: number): number => {
  return (level * level * 50) + (level * 50);
};