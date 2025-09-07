import { useState, useEffect } from 'react';
import { User, MoodEntry, GameSession, Achievement, DailyQuest, PowerUp } from '../types';

const INITIAL_USER: User = {
  id: '1',
  name: 'Alex',
  email: 'alex@example.com',
  level: 1,
  xp: 0,
  currentStreak: 7,
  longestStreak: 12,
  goals: ['focus', 'stress-relief']
};

const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: '1', title: 'First Steps', description: 'Complete your first challenge', icon: '🎯', unlocked: false, category: 'mindful', rarity: 'common' },
  { id: '2', title: 'Week Warrior', description: 'Maintain a 7-day streak', icon: '🔥', unlocked: false, category: 'mindful', rarity: 'rare' },
  { id: '3', title: 'Zen Master', description: 'Complete 50 breathing sessions', icon: '🧘', unlocked: false, category: 'mindful', rarity: 'epic' },
  { id: '4', title: 'Focus Champion', description: 'Complete 25 focus sessions', icon: '💡', unlocked: false, category: 'focus', rarity: 'epic' },
  { id: '5', title: 'Mind Ninja', description: 'Reach level 10', icon: '🥷', unlocked: false, category: 'mindful', rarity: 'legendary' },
  { id: '6', title: 'Creative Spark', description: 'Complete 20 creativity challenges', icon: '✨', unlocked: false, category: 'creative', rarity: 'rare' }
];

const generateDailyQuests = (): DailyQuest[] => {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const questPool = [
    { title: 'Breathe Easy', description: 'Complete 3 breathing rounds', type: 'breathing' as const, target: 3, xpReward: 30 },
    { title: 'Focus Power', description: 'Complete 1 focus session', type: 'focus' as const, target: 1, xpReward: 50 },
    { title: 'Creative Flow', description: 'Complete 2 creativity challenges', type: 'creativity' as const, target: 2, xpReward: 40 },
    { title: 'Mood Lifter', description: 'Play 3 mood boost games', type: 'mood-boost' as const, target: 3, xpReward: 25 },
    { title: 'Mind Warrior', description: 'Complete any 5 activities', type: 'combo' as const, target: 5, xpReward: 75 }
  ];
  
  return questPool.slice(0, 3).map((quest, index) => ({
    id: `${today}-${index}`,
    ...quest,
    progress: 0,
    completed: false,
    expiresAt: tomorrow.toISOString()
  }));
};

const INITIAL_POWERUPS: PowerUp[] = [
  { id: '1', name: 'Focus Boost', description: 'Double XP for next focus session', icon: '⚡', type: 'focus-boost', quantity: 1 },
  { id: '2', name: 'Calm Shield', description: 'Skip a day without breaking streak', icon: '🛡️', type: 'streak-saver', quantity: 2 }
];

export const useGameState = () => {
  const [user, setUser] = useState<User>(INITIAL_USER);
  const [todaysMood, setTodaysMood] = useState<MoodEntry | null>(null);
  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  const [recentSessions, setRecentSessions] = useState<GameSession[]>([]);
  const [dailyQuests, setDailyQuests] = useState<DailyQuest[]>(generateDailyQuests());
  const [powerUps, setPowerUps] = useState<PowerUp[]>(INITIAL_POWERUPS);
  const [hasCompletedFirstSession, setHasCompletedFirstSession] = useState(false);

  const addXP = (amount: number) => {
    setUser(prev => {
      const newXP = prev.xp + amount;
      const newLevel = Math.floor(newXP / 200) + 1; // Level up every 200 XP
      return { ...prev, xp: newXP, level: Math.max(newLevel, prev.level) };
    });
  };

  const getUserTitle = (level: number) => {
    if (level >= 10) return 'Mind Ninja';
    if (level >= 7) return 'Focus Master';
    if (level >= 5) return 'Zen Warrior';
    if (level >= 3) return 'Calm Apprentice';
    return 'Mind Explorer';
  };

  const updateStreak = () => {
    setUser(prev => ({
      ...prev,
      currentStreak: prev.currentStreak + 1,
      longestStreak: Math.max(prev.longestStreak, prev.currentStreak + 1)
    }));
  };

  const updateDailyQuests = (gameType: string) => {
    setDailyQuests(prev => prev.map(quest => {
      if ((quest.type === gameType || quest.type === 'combo') && !quest.completed) {
        const newProgress = quest.progress + 1;
        const completed = newProgress >= quest.target;
        
        if (completed && !quest.completed) {
          addXP(quest.xpReward);
        }
        
        return { ...quest, progress: newProgress, completed };
      }
      return quest;
    }));
  };
  const recordMood = (mood: number, energy: number, stress: number) => {
    const moodEntry: MoodEntry = {
      date: new Date().toISOString().split('T')[0],
      mood,
      energy,
      stress
    };
    setTodaysMood(moodEntry);
  };

  const completeGameSession = (session: GameSession) => {
    if (!hasCompletedFirstSession) {
      setHasCompletedFirstSession(true);
      // First session bonus
      addXP(20);
      setAchievements(prev => 
        prev.map(a => a.id === '1' ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() } : a)
      );
    }
    
    setRecentSessions(prev => [session, ...prev.slice(0, 9)]);
    addXP(session.xpEarned);
    updateDailyQuests(session.gameType);
    
    // Check for achievements
    if (session.gameType === 'breathing' && !achievements.find(a => a.id === '3')?.unlocked) {
      const breathingSessions = recentSessions.filter(s => s.gameType === 'breathing').length + 1;
      if (breathingSessions >= 50) {
        setAchievements(prev => 
          prev.map(a => a.id === '3' ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() } : a)
        );
      }
    }
    
    // Check for streak achievements
    if (user.currentStreak >= 7 && !achievements.find(a => a.id === '2')?.unlocked) {
      setAchievements(prev => 
        prev.map(a => a.id === '2' ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() } : a)
      );
    }
    
    // Check for level achievements
    if (user.level >= 10 && !achievements.find(a => a.id === '5')?.unlocked) {
      setAchievements(prev => 
        prev.map(a => a.id === '5' ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() } : a)
      );
    }
  };

  const getRecommendedActivity = (): string => {
    if (!todaysMood) return 'breathing';
    
    if (todaysMood.stress > 3) return 'breathing';
    if (todaysMood.energy < 3) return 'mood-boost';
    if (todaysMood.mood > 3) return 'creativity';
    return 'focus';
  };

  const getPersonalizedMessage = (): string => {
    if (!todaysMood) return "Ready to start your mental fitness journey?";
    
    const messages = {
      high_stress: "Let's calm that busy mind with some breathing exercises 🌿",
      low_energy: "Time for a quick mood boost to energize your day! ⚡",
      good_mood: "You're feeling great! Perfect time for some creative challenges ✨",
      focused: "Your mind is sharp today - let's tackle some focus training 🎯"
    };
    
    if (todaysMood.stress > 3) return messages.high_stress;
    if (todaysMood.energy < 3) return messages.low_energy;
    if (todaysMood.mood > 3) return messages.good_mood;
    return messages.focused;
  };
  return {
    user,
    userTitle: getUserTitle(user.level),
    todaysMood,
    achievements,
    recentSessions,
    dailyQuests,
    powerUps,
    hasCompletedFirstSession,
    recordMood,
    completeGameSession,
    getRecommendedActivity,
    getPersonalizedMessage,
    updateStreak
  };
};