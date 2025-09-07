import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface GameHubProps {
  onGameSelect: (gameType: string) => void;
  onBack: () => void;
}

const games = [
  {
    id: 'breathing',
    title: 'Breathing Challenge',
    description: 'Guided breathing exercises to reduce stress and improve focus',
    emoji: '🫁',
    duration: '5 min',
    xp: '30 XP',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'focus',
    title: 'Focus Timer',
    description: 'Pomodoro-style timer to boost productivity and concentration',
    emoji: '🎯',
    duration: '25 min',
    xp: '50 XP',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'creativity',
    title: 'Creativity Spark',
    description: 'Writing prompts and word challenges to unlock your imagination',
    emoji: '🎨',
    duration: '10 min',
    xp: '40 XP',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'mood-boost',
    title: 'Mood Boost',
    description: 'Quick games and activities to lift your spirits',
    emoji: '⚡',
    duration: '3 min',
    xp: '20 XP',
    color: 'from-orange-500 to-red-500'
  }
];

export const GameHub: React.FC<GameHubProps> = ({ onGameSelect, onBack }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <h2 className="text-xl font-bold text-gray-800">Mini-Games</h2>
        <div></div>
      </div>

      <div className="text-center mb-6">
        <p className="text-gray-600">Choose a game to boost your mental fitness and earn XP!</p>
      </div>

      <div className="grid gap-4">
        {games.map((game) => (
          <Card
            key={game.id}
            onClick={() => onGameSelect(game.id)}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <div className="flex items-center space-x-4">
              <div className={`p-4 rounded-full bg-gradient-to-r ${game.color}`}>
                <span className="text-2xl">{game.emoji}</span>
              </div>
              
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">{game.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{game.description}</p>
                
                <div className="flex items-center space-x-4 text-sm">
                  <span className="text-blue-600 font-medium">⏱️ {game.duration}</span>
                  <span className="text-purple-600 font-medium">⭐ {game.xp}</span>
                </div>
              </div>
              
              <div className="text-gray-400">
                →
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <h3 className="text-lg font-semibold mb-2">🎯 Daily Challenge</h3>
        <p className="text-indigo-100 text-sm mb-4">
          Complete all four games today to unlock a bonus reward!
        </p>
        <div className="text-indigo-100 text-sm">
          Progress: 2/4 games completed
        </div>
      </Card>
    </div>
  );
};