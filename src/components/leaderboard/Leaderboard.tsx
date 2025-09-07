import React from 'react';
import { Card } from '../ui/Card';
import { Trophy, Medal, Award, Crown, Users, Zap } from 'lucide-react';

const mockLeaderboard = [
  { rank: 1, name: 'Sarah M.', level: 8, weeklyXp: 450, streak: 15, avatar: '👩‍💼', title: 'Mind Ninja' },
  { rank: 2, name: 'Mike L.', level: 7, weeklyXp: 420, streak: 12, avatar: '👨‍💻', title: 'Focus Master' },
  { rank: 3, name: 'You', level: 3, weeklyXp: 280, streak: 7, avatar: '🎯', title: 'Calm Apprentice' },
  { rank: 4, name: 'Emma R.', level: 6, weeklyXp: 260, streak: 9, avatar: '👩‍🎓', title: 'Zen Warrior' },
  { rank: 5, name: 'Alex K.', level: 5, weeklyXp: 240, streak: 8, avatar: '👨‍🎨', title: 'Zen Warrior' },
];

const mindSquads = [
  { name: 'Focus Warriors', members: 4, weeklyXp: 1250, goal: 1500 },
  { name: 'Zen Masters', members: 3, weeklyXp: 980, goal: 1200 },
  { name: 'Calm Collective', members: 5, weeklyXp: 1450, goal: 1800 }
];
export const Leaderboard: React.FC = () => {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="text-yellow-500" size={20} />;
      case 2: return <Medal className="text-gray-400" size={20} />;
      case 3: return <Award className="text-orange-500" size={20} />;
      default: return <div className="w-5 h-5 bg-gray-300 rounded-full flex items-center justify-center text-xs font-bold text-gray-600">{rank}</div>;
    }
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'from-yellow-400 to-orange-500';
    if (rank === 2) return 'from-gray-300 to-gray-500';
    if (rank === 3) return 'from-orange-400 to-red-500';
    return 'from-purple-400 to-blue-500';
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Weekly Rankings</h2>
        <p className="text-gray-600">See how you stack up against friends</p>
      </div>

      {/* Top 3 Podium */}
      <div className="flex justify-center items-end space-x-4 mb-8">
        {mockLeaderboard.slice(0, 3).map((user, index) => {
          const heights = ['h-20', 'h-24', 'h-16'];
          const positions = [1, 0, 2]; // Reorder for podium effect
          const actualUser = mockLeaderboard[positions[index]];
          
          return (
            <div key={actualUser.rank} className="text-center">
              <div className={`w-16 ${heights[positions[index]]} bg-gradient-to-t ${getRankColor(actualUser.rank)} rounded-t-lg flex items-end justify-center pb-2 mb-2`}>
                <span className="text-white text-2xl">{actualUser.avatar}</span>
              </div>
              <div className="text-sm font-semibold text-gray-800">{actualUser.name}</div>
              <div className="text-xs text-gray-600">{actualUser.weeklyXp} XP</div>
              <div className="text-xs text-purple-600 font-medium">{actualUser.title}</div>
            </div>
          );
        })}
      </div>

      {/* Full Leaderboard */}
      <div className="space-y-3">
        {mockLeaderboard.map((user) => (
          <Card 
            key={user.rank} 
            className={`${user.name === 'You' ? 'ring-2 ring-purple-500 bg-purple-50' : ''}`}
          >
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-10 h-10">
                {getRankIcon(user.rank)}
              </div>
              
              <div className="text-2xl">{user.avatar}</div>
              
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold text-gray-800">{user.name}</h3>
                  {user.name === 'You' && (
                    <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded-full">You</span>
                  )}
                </div>
                <div className="text-sm text-gray-600">Level {user.level} • {user.title}</div>
              </div>
              
              <div className="text-right">
                <div className="font-semibold text-purple-600">{user.weeklyXp} XP</div>
                <div className="text-sm text-gray-600 flex items-center">
                  🔥 {user.streak}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Mind Squads */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Users size={20} className="mr-2 text-blue-600" />
          Mind Squads
        </h3>
        <div className="space-y-3">
          {mindSquads.map((squad, index) => (
            <div key={squad.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div>
                <h4 className="font-semibold text-gray-800">{squad.name}</h4>
                <div className="text-sm text-gray-600">{squad.members} members</div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-blue-600">{squad.weeklyXp}/{squad.goal} XP</div>
                <div className="text-xs text-gray-500">Weekly Goal</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-xl text-center">
          <div className="text-blue-800 font-semibold text-sm mb-2">Join a Mind Squad!</div>
          <div className="text-blue-700 text-xs">Team up with friends for weekly challenges and bonus XP</div>
        </div>
      </Card>
      {/* Community Stats */}
      <Card className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Trophy size={20} className="mr-2" />
          Community Stats
        </h3>
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold">1,247</div>
            <div className="text-indigo-100 text-sm">Active Players</div>
          </div>
          <div>
            <div className="text-2xl font-bold">58,392</div>
            <div className="text-indigo-100 text-sm">Total XP This Week</div>
          </div>
        </div>
        <div className="mt-4 p-3 bg-white/10 rounded-xl">
          <div className="flex items-center justify-center text-yellow-300 mb-2">
            <Zap size={16} className="mr-2" />
            <span className="font-semibold">Global Challenge Active!</span>
          </div>
          <div className="text-indigo-100 text-sm text-center">
            Join 500+ players in today's 5-minute focus session at 3 PM
          </div>
        </div>
      </Card>

      {/* Achievements */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Achievements</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">🎯</div>
            <div>
              <div className="font-semibold text-gray-800">First Steps</div>
              <div className="text-gray-600 text-sm">Completed your first challenge</div>
            </div>
            <div className="ml-auto text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
              Just unlocked!
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-2xl">🔥</div>
            <div>
              <div className="font-semibold text-gray-800">Week Warrior</div>
              <div className="text-gray-600 text-sm">Maintained a 7-day streak</div>
            </div>
            <div className="ml-auto text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
              Rare
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};