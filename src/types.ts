export interface User {
  id: string;
  name: string;
  email: string;
  level: number;
  xp: number;
  currentStreak: number;
  longestStreak: number;
  goals: ('stress-relief' | 'focus' | 'creativity')[];
}

export interface MoodEntry {
  date: string;
  mood: number; // 1-5 scale
  energy: number; // 1-5 scale
  stress: number; // 1-5 scale
}

export interface GameSession {
  gameType: 'breathing' | 'focus' | 'creativity' | 'mood-boost';
  duration: number;
  score: number;
  xpEarned: number;
  completedAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  category: 'mindful' | 'focus' | 'creative' | 'social';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface LeaderboardEntry {
  userId: string;
  name: string;
  level: number;
  weeklyXp: number;
  currentStreak: number;
  title: string;
  avatar: string;
}

export interface DailyQuest {
  id: string;
  title: string;
  description: string;
  type: 'breathing' | 'focus' | 'creativity' | 'mood-boost' | 'combo';
  target: number;
  progress: number;
  xpReward: number;
  completed: boolean;
  expiresAt: string;
}

export interface PowerUp {
  id: string;
  name: string;
  description: string;
  icon: string;
  type: 'focus-boost' | 'calm-shield' | 'creativity-spark' | 'streak-saver';
  quantity: number;
}

export interface MindSquad {
  id: string;
  name: string;
  members: string[];
  weeklyGoal: number;
  weeklyProgress: number;
  createdAt: string;
}