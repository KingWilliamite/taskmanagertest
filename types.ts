export enum CharacterClass {
  WARRIOR = 'Warrior',
  SCHOLAR = 'Scholar',
  MERCHANT = 'Merchant',
  DIPLOMAT = 'Diplomat',
  ADVENTURER = 'Adventurer'
}

export enum StatType {
  VITALITY = 'Vitality',
  WISDOM = 'Wisdom',
  FORTUNE = 'Fortune',
  CHARISMA = 'Charisma'
}

export enum QuestCategory {
  HEALTH = 'Health',
  INTELLIGENCE = 'Intelligence',
  MONEY = 'Money',
  RELATIONSHIPS = 'Relationships',
  GENERAL = 'General'
}

export enum QuestDifficulty {
  TRIVIAL = 'Trivial',
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard',
  EPIC = 'Epic',
  LEGENDARY = 'Legendary'
}

export enum RewardTier {
  COMMON = 'Common',
  UNCOMMON = 'Uncommon',
  RARE = 'Rare',
  EPIC = 'Epic',
  LEGENDARY = 'Legendary',
  NONE = 'None'
}

export interface Character {
  name: string;
  title: string;
  class: CharacterClass;
  stats: {
    [key in StatType]: number;
  };
  xp: number;
  hp: number;
  mp: number;
  gold: number;
  streak: number;
  lastLoginDate: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  category: QuestCategory;
  difficulty: QuestDifficulty;
  completed: boolean;
  failed: boolean;
  dueDate?: string;
  createdAt: string;
  completedAt?: string;
  recurrence?: 'daily' | 'weekly' | 'monthly' | null;
  isUrgent?: boolean;
}

export interface GameState {
  character: Character | null;
  quests: Quest[];
  inventory: string[]; // Placeholder for rewards
  view: 'active' | 'log' | 'character' | 'stats';
  isLevelUp: boolean;
  pendingReward: RewardTier | null;
}

export const INITIAL_STATS = {
  [StatType.VITALITY]: 10,
  [StatType.WISDOM]: 10,
  [StatType.FORTUNE]: 10,
  [StatType.CHARISMA]: 10,
};