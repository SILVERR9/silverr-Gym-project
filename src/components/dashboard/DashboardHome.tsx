import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
import { MoodCheckIn } from './MoodCheckIn';
import { DailyQuests } from './DailyQuests';
import { WelcomeBonus } from './WelcomeBonus';
import { useGameState } from '../../hooks/useGameState';
import { Flame, Star, Trophy, Target, Crown, Zap } from 'lucide-react';

interface DashboardHomeProps {
  onStartGame: (gameType: string) => void;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({ onStartGame }) => {
  const { 
    user, 
    userTitle, 
    todaysMood, 
    dailyQuests, 
    hasCompletedFirstSession,
    recordMood, 
    getRecommendedActivity, 
    getPersonalizedMessage 
  } = useGameState();

  const xpProgress = (user.xp % 200) / 200 * 100;
  const nextLevel = user.level + 1;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Welcome back, {user.name}! 👋</h1>
        <p className="text-gray-600">{getPersonalizedMessage()}</p>
      </div>

      {/* Welcome Bonus for First-Time Users */}
      {!hasCompletedFirstSession && <WelcomeBonus onStartGame={onStartGame} />}

      {/* Level Progress */}
      <Card gradient>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-lg font-semibold text-gray-800">Level {user.level}</h3>
              <Crown size={16} className="text-yellow-500" />
            </div>
            <p className="text-gray-600 text-sm">{userTitle}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center text-purple-600 font-semibold">
              <Star size={16} className="mr-1" />
              {user.xp} XP
            </div>
            <div className="text-xs text-gray-500">
              {200 - (user.xp % 200)} XP to next level
            </div>
          </div>
        </div>
        <ProgressBar
          progress={xpProgress}
          label={`Level ${nextLevel}`}
          showLabel
          color="purple"
        />
      </Card>

      {/* Daily Quests */}
      <DailyQuests quests={dailyQuests} onStartGame={onStartGame} />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Flame size={24} className="text-orange-500" />
          </div>
          <div className="text-2xl font-bold text-gray-800">{user.currentStreak}</div>
          <div className="text-gray-600 text-sm">Day Streak</div>
          {user.currentStreak > 0 && (
            <div className="text-xs text-orange-600 font-medium mt-1">
              Don't break the chain! 🔥
            </div>
          )}
        </Card>
        
        <Card className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Trophy size={24} className="text-yellow-500" />
          </div>
          <div className="text-2xl font-bold text-gray-800">{user.longestStreak}</div>
          <div className="text-gray-600 text-sm">Best Streak</div>
        </Card>
      </div>

      {/* Mood Check-in */}
      {!todaysMood && <MoodCheckIn onComplete={recordMood} />}

      {/* Recommended Activity */}
      {todaysMood && (
        <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
          <div className="flex items-center mb-4">
            <Target size={24} className="mr-3" />
            <h3 className="text-xl font-semibold">Today's Challenge</h3>
          </div>
          <p className="mb-4">Based on your mood, we recommend a {getRecommendedActivity()} session.</p>
          <Button
            onClick={() => onStartGame(getRecommendedActivity())}
            className="bg-white text-purple-600 hover:bg-gray-100 w-full"
          >
            Start Challenge
          </Button>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="outline"
          onClick={() => onStartGame('breathing')}
          className="flex flex-col items-center py-4"
        >
          <span className="text-2xl mb-2">🫁</span>
          <span>Breathe</span>
        </Button>
        
        <Button
          variant="outline"
          onClick={() => onStartGame('focus')}
          className="flex flex-col items-center py-4"
        >
          <span className="text-2xl mb-2">🎯</span>
          <span>Focus</span>
        </Button>
      </div>
    </div>
  );
};