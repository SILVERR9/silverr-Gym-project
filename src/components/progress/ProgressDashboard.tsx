import React from 'react';
import { Card } from '../ui/Card';
import { ProgressBar } from '../ui/ProgressBar';
import { TrendingUp, Calendar, Target, Brain } from 'lucide-react';

const mockData = {
  weeklyStats: {
    totalSessions: 12,
    totalMinutes: 85,
    avgMood: 3.8,
    streakDays: 7
  },
  moodTrend: [
    { day: 'Mon', mood: 3, stress: 4, energy: 2 },
    { day: 'Tue', mood: 4, stress: 3, energy: 3 },
    { day: 'Wed', mood: 4, stress: 2, energy: 4 },
    { day: 'Thu', mood: 5, stress: 2, energy: 4 },
    { day: 'Fri', mood: 4, stress: 3, energy: 3 },
    { day: 'Sat', mood: 5, stress: 1, energy: 5 },
    { day: 'Sun', mood: 4, stress: 2, energy: 4 }
  ],
  gameStats: [
    { game: 'Breathing', sessions: 5, avgScore: 85, bestStreak: 12 },
    { game: 'Focus Timer', sessions: 3, avgScore: 92, bestStreak: 8 },
    { game: 'Creativity', sessions: 2, avgScore: 78, bestStreak: 5 },
    { game: 'Mood Boost', sessions: 2, avgScore: 88, bestStreak: 6 }
  ]
};

export const ProgressDashboard: React.FC = () => {
  const getMoodColor = (mood: number) => {
    if (mood >= 4) return 'bg-green-500';
    if (mood >= 3) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Progress</h2>
        <p className="text-gray-600">Track your mental fitness journey</p>
      </div>

      {/* Weekly Overview */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="text-center">
          <Calendar className="mx-auto mb-2 text-blue-600" size={24} />
          <div className="text-2xl font-bold text-gray-800">{mockData.weeklyStats.totalSessions}</div>
          <div className="text-gray-600 text-sm">Sessions</div>
        </Card>
        
        <Card className="text-center">
          <Target className="mx-auto mb-2 text-green-600" size={24} />
          <div className="text-2xl font-bold text-gray-800">{mockData.weeklyStats.totalMinutes}</div>
          <div className="text-gray-600 text-sm">Minutes</div>
        </Card>
      </div>

      {/* Mood Trends */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <TrendingUp size={20} className="mr-2 text-purple-600" />
          Weekly Mood Trend
        </h3>
        
        <div className="space-y-3">
          {mockData.moodTrend.map((day, index) => (
            <div key={day.day} className="flex items-center space-x-4">
              <div className="w-8 text-sm font-medium text-gray-600">{day.day}</div>
              
              <div className="flex-1 flex items-center space-x-2">
                <div className="text-xs text-gray-500 w-12">Mood</div>
                <div className="flex space-x-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 rounded-full ${
                        i < day.mood ? getMoodColor(day.mood) : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              <div className="text-xs text-gray-600">{day.mood}/5</div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-xl">
          <div className="text-green-800 font-semibold text-sm">
            📈 Great progress! Your mood improved by 20% this week
          </div>
        </div>
      </Card>

      {/* Game Performance */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Brain size={20} className="mr-2 text-blue-600" />
          Game Performance
        </h3>
        
        <div className="space-y-4">
          {mockData.gameStats.map((game) => (
            <div key={game.game} className="border border-gray-200 rounded-xl p-4">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-gray-800">{game.game}</h4>
                <div className="text-sm text-gray-600">{game.sessions} sessions</div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Average Score</span>
                  <span className="font-medium">{game.avgScore}%</span>
                </div>
                <ProgressBar progress={game.avgScore} color="blue" />
                
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Best Streak</span>
                  <span className="font-medium">{game.bestStreak} days</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Insights */}
      <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <h3 className="text-lg font-semibold mb-4">💡 Personal Insights</h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-start space-x-2">
            <span>•</span>
            <span>You perform best on breathing exercises in the morning</span>
          </div>
          <div className="flex items-start space-x-2">
            <span>•</span>
            <span>Your focus sessions are 15% more effective on weekdays</span>
          </div>
          <div className="flex items-start space-x-2">
            <span>•</span>
            <span>Creativity peaks after completing breathing exercises</span>
          </div>
        </div>
      </Card>
    </div>
  );
};