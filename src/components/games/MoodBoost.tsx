import React, { useState, useEffect } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Shuffle } from 'lucide-react';

interface MoodBoostProps {
  onComplete: (score: number, xp: number) => void;
  onBack: () => void;
}

const colorSequences = [
  ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'],
  ['#6C5CE7', '#A29BFE', '#FD79A8', '#FDCB6E', '#E17055'],
  ['#00B894', '#00CEC9', '#0984E3', '#6C5CE7', '#A29BFE']
];

const affirmations = [
  "You are capable of amazing things! 🌟",
  "Your positive energy is contagious! ✨",
  "You make a difference just by being you! 💫",
  "Today is full of possibilities! 🌈",
  "You are stronger than you think! 💪"
];

export const MoodBoost: React.FC<MoodBoostProps> = ({ onComplete, onBack }) => {
  const [gameType, setGameType] = useState<'colors' | 'reactions' | 'affirmations'>('colors');
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const [sequence, setSequence] = useState<string[]>([]);
  const [playerSequence, setPlayerSequence] = useState<string[]>([]);
  const [showingSequence, setShowingSequence] = useState(false);
  const [currentAffirmation, setCurrentAffirmation] = useState(affirmations[0]);

  useEffect(() => {
    if (gameType === 'colors') {
      generateSequence();
    } else if (gameType === 'affirmations') {
      setCurrentAffirmation(affirmations[Math.floor(Math.random() * affirmations.length)]);
    }
  }, [gameType, level]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      endGame();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  const generateSequence = () => {
    const colors = colorSequences[Math.floor(Math.random() * colorSequences.length)];
    const newSequence = [];
    for (let i = 0; i < level + 2; i++) {
      newSequence.push(colors[Math.floor(Math.random() * colors.length)]);
    }
    setSequence(newSequence);
    setPlayerSequence([]);
    showSequenceToPlayer(newSequence);
  };

  const showSequenceToPlayer = (seq: string[]) => {
    setShowingSequence(true);
    seq.forEach((color, index) => {
      setTimeout(() => {
        // Visual feedback would go here
        if (index === seq.length - 1) {
          setShowingSequence(false);
        }
      }, (index + 1) * 800);
    });
  };

  const handleColorClick = (color: string) => {
    if (showingSequence) return;
    
    const newPlayerSequence = [...playerSequence, color];
    setPlayerSequence(newPlayerSequence);

    if (newPlayerSequence[newPlayerSequence.length - 1] !== sequence[newPlayerSequence.length - 1]) {
      // Wrong color
      setScore(prev => Math.max(0, prev - 5));
      generateSequence();
    } else if (newPlayerSequence.length === sequence.length) {
      // Correct sequence!
      setScore(prev => prev + level * 10);
      setLevel(prev => prev + 1);
      generateSequence();
    }
  };

  const startGame = () => {
    setIsActive(true);
    setScore(0);
    setLevel(1);
    setTimeLeft(60);
    if (gameType === 'colors') {
      generateSequence();
    }
  };

  const endGame = () => {
    setIsActive(false);
    const xp = Math.floor(score / 2);
    onComplete(score, xp);
  };

  const switchGameType = (type: 'colors' | 'reactions' | 'affirmations') => {
    setGameType(type);
    setIsActive(false);
    setScore(0);
    setLevel(1);
    setTimeLeft(60);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <h2 className="text-xl font-bold text-gray-800">Mood Boost</h2>
        <div></div>
      </div>

      <div className="flex justify-center">
        <div className="bg-gray-100 rounded-lg p-1 flex">
          {['colors', 'reactions', 'affirmations'].map((type) => (
            <button
              key={type}
              onClick={() => switchGameType(type as any)}
              className={`px-3 py-2 rounded-md transition-all text-sm ${
                gameType === type 
                  ? 'bg-white shadow text-purple-600 font-semibold' 
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-lg font-semibold text-gray-800">Score: {score}</div>
            {gameType === 'colors' && <div className="text-sm text-gray-600">Level: {level}</div>}
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-purple-600">{timeLeft}s</div>
            <div className="text-sm text-gray-600">Time left</div>
          </div>
        </div>

        {gameType === 'colors' && (
          <div>
            <div className="text-center mb-4">
              <h3 className="font-semibold text-gray-800 mb-2">Color Memory</h3>
              <p className="text-gray-600 text-sm">
                {showingSequence ? 'Watch the sequence...' : 'Repeat the pattern!'}
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-3 mb-6">
              {colorSequences[0].map((color, index) => (
                <button
                  key={index}
                  onClick={() => handleColorClick(color)}
                  disabled={showingSequence}
                  className="h-16 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 border-4 border-transparent hover:border-gray-300"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        )}

        {gameType === 'reactions' && (
          <div className="text-center">
            <h3 className="font-semibold text-gray-800 mb-4">Quick Reactions</h3>
            <div className="bg-gradient-to-r from-green-400 to-blue-500 h-32 rounded-xl flex items-center justify-center mb-4">
              <div className="text-white text-2xl font-bold">TAP!</div>
            </div>
            <p className="text-gray-600 text-sm">Tap when you see the signal!</p>
          </div>
        )}

        {gameType === 'affirmations' && (
          <div className="text-center">
            <h3 className="font-semibold text-gray-800 mb-4">Daily Affirmation</h3>
            <div className="bg-gradient-to-r from-pink-400 to-purple-500 p-8 rounded-xl mb-6">
              <div className="text-white text-xl font-semibold">{currentAffirmation}</div>
            </div>
            <Button 
              onClick={() => setCurrentAffirmation(affirmations[Math.floor(Math.random() * affirmations.length)])}
              variant="outline"
              className="flex items-center space-x-2"
            >
              <Shuffle size={16} />
              <span>New Affirmation</span>
            </Button>
          </div>
        )}

        {!isActive && gameType !== 'affirmations' ? (
          <Button onClick={startGame} className="w-full" size="lg">
            Start Game
          </Button>
        ) : gameType !== 'affirmations' && (
          <Button onClick={endGame} variant="secondary" className="w-full">
            End Game
          </Button>
        )}

        {gameType === 'affirmations' && (
          <Button onClick={() => onComplete(50, 20)} className="w-full" size="lg">
            Feeling Better! (+20 XP)
          </Button>
        )}
      </Card>
    </div>
  );
};