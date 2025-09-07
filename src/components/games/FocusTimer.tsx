import React, { useState, useEffect } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
import { Play, Pause, Square } from 'lucide-react';

interface FocusTimerProps {
  onComplete: (score: number, xp: number) => void;
  onBack: () => void;
}

export const FocusTimer: React.FC<FocusTimerProps> = ({ onComplete, onBack }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsCompleted(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setTimeLeft(25 * 60);
    setIsRunning(false);
    setIsCompleted(false);
  };

  const completeSession = () => {
    const score = isCompleted ? 100 : Math.floor(((25 * 60 - timeLeft) / (25 * 60)) * 100);
    const xp = isCompleted ? 50 : Math.floor(score / 2);
    onComplete(score, xp);
  };

  const progress = ((25 * 60 - timeLeft) / (25 * 60)) * 100;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <h2 className="text-xl font-bold text-gray-800">Focus Timer</h2>
        <div></div>
      </div>

      <Card className="text-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">Pomodoro Focus Session</h3>
        
        <div className="mb-8">
          <div className="text-6xl font-bold text-gray-800 mb-4 font-mono">
            {formatTime(timeLeft)}
          </div>
          <ProgressBar 
            progress={progress} 
            color="blue" 
            className="max-w-sm mx-auto"
            showLabel
            label={`${Math.round(progress)}% Complete`}
          />
        </div>

        {isCompleted && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
            <div className="text-green-800 font-semibold mb-2">🎉 Session Complete!</div>
            <div className="text-green-700 text-sm">You've completed a full 25-minute focus session.</div>
          </div>
        )}

        <div className="flex justify-center space-x-4 mb-6">
          <Button
            onClick={toggleTimer}
            variant={isRunning ? 'secondary' : 'primary'}
            className="flex items-center space-x-2"
          >
            {isRunning ? <Pause size={20} /> : <Play size={20} />}
            <span>{isRunning ? 'Pause' : 'Start'}</span>
          </Button>
          
          <Button onClick={resetTimer} variant="outline" className="flex items-center space-x-2">
            <Square size={20} />
            <span>Reset</span>
          </Button>
        </div>

        <div className="text-center">
          <div className="text-sm text-gray-600 mb-4">
            Stay focused and earn points! Minimize distractions for the best results.
          </div>
          <Button onClick={completeSession} variant="secondary" className="w-full">
            End Session & Collect Rewards
          </Button>
        </div>
      </Card>

      <Card className="bg-blue-50 border-blue-200">
        <h4 className="font-semibold text-blue-800 mb-2">💡 Focus Tips</h4>
        <ul className="text-blue-700 text-sm space-y-1">
          <li>• Put your phone in another room</li>
          <li>• Close unnecessary browser tabs</li>
          <li>• Take deep breaths if you feel distracted</li>
          <li>• Celebrate small wins along the way</li>
        </ul>
      </Card>
    </div>
  );
};