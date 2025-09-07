import React, { useState, useEffect } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
import { Sparkles } from 'lucide-react';

interface BreathingChallengeProps {
  onComplete: (score: number, xp: number) => void;
  onBack: () => void;
}

export const BreathingChallenge: React.FC<BreathingChallengeProps> = ({ onComplete, onBack }) => {
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale' | 'rest'>('inhale');
  const [timeLeft, setTimeLeft] = useState(4);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [score, setScore] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);

  const phaseDurations = {
    inhale: 4,
    hold: 7,
    exhale: 8,
    rest: 1
  };

  const phaseInstructions = {
    inhale: 'Breathe In',
    hold: 'Hold',
    exhale: 'Breathe Out',
    rest: 'Rest'
  };

  const phaseDescriptions = {
    inhale: 'Fill your lungs like a balloon expanding 🎈',
    hold: 'Hold that breath, you\'re doing great! 💪',
    exhale: 'Release slowly like waves on the shore 🌊',
    rest: 'Perfect! Take a moment to relax 😌'
  };
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      nextPhase();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, phase]);

  const nextPhase = () => {
    const phases: (keyof typeof phaseDurations)[] = ['inhale', 'hold', 'exhale', 'rest'];
    const currentIndex = phases.indexOf(phase);
    const nextIndex = (currentIndex + 1) % phases.length;
    const nextPhase = phases[nextIndex];

    if (nextPhase === 'inhale' && phase === 'rest') {
      setCyclesCompleted(prev => prev + 1);
      setScore(prev => prev + 10);
      
      if (cyclesCompleted + 1 >= 5) {
        setIsActive(false);
        setShowCelebration(true);
        setTimeout(() => {
          onComplete(score + 10, 30);
        }, 2000);
        return;
      }
    }

    setPhase(nextPhase);
    setTimeLeft(phaseDurations[nextPhase]);
  };

  const startBreathing = () => {
    setIsActive(true);
    setTimeLeft(phaseDurations[phase]);
  };

  const getPhaseColor = () => {
    switch (phase) {
      case 'inhale': return 'blue';
      case 'hold': return 'purple';
      case 'exhale': return 'green';
      case 'rest': return 'orange';
      default: return 'blue';
    }
  };

  const progress = ((phaseDurations[phase] - timeLeft) / phaseDurations[phase]) * 100;

  if (showCelebration) {
    return (
      <div className="space-y-6">
        <Card className="text-center bg-gradient-to-r from-green-400 to-blue-500 text-white">
          <div className="py-8">
            <div className="text-6xl mb-4 animate-bounce">🎉</div>
            <h2 className="text-3xl font-bold mb-4">Amazing Work!</h2>
            <p className="text-xl mb-4">You completed 5 breathing cycles!</p>
            <div className="flex items-center justify-center space-x-4 text-lg">
              <div className="flex items-center">
                <Sparkles size={20} className="mr-2" />
                <span>+{score} points</span>
              </div>
              <div className="flex items-center">
                <Sparkles size={20} className="mr-2" />
                <span>+30 XP</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <h2 className="text-xl font-bold text-gray-800">Breathing Challenge</h2>
        <div></div>
      </div>

      <Card className="text-center">
        <div className="mb-6">
          <div className="text-sm text-gray-600 mb-2">Cycle {cyclesCompleted + 1} of 5</div>
          <ProgressBar progress={(cyclesCompleted / 5) * 100} color="blue" />
        </div>

        <div className={`w-40 h-40 mx-auto rounded-full border-8 flex items-center justify-center mb-6 transition-all duration-1000 shadow-lg ${
          phase === 'inhale' ? 'border-blue-400 scale-110' :
          phase === 'hold' ? 'border-purple-400 scale-110' :
          phase === 'exhale' ? 'border-green-400 scale-90' :
          'border-orange-400 scale-100'
        }`}>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-800">{timeLeft}</div>
            <div className="text-sm text-gray-600">seconds</div>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">
            {phaseInstructions[phase]}
          </h3>
          <p className="text-gray-600 text-sm mb-3">{phaseDescriptions[phase]}</p>
          <ProgressBar 
            progress={progress} 
            color={getPhaseColor()} 
            className="max-w-xs mx-auto"
          />
        </div>

        {!isActive && cyclesCompleted === 0 && (
          <Button onClick={startBreathing} className="w-full" size="lg">
            Start Breathing Exercise
          </Button>
        )}

        {isActive && (
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-700 mb-2">
              Score: {score} points
            </div>
            <div className="text-sm text-gray-600">
              Follow the breathing pattern and earn points!
            </div>
          </div>
        )}
      </Card>
      
      <Card className="bg-blue-50 border-blue-200">
        <h4 className="font-semibold text-blue-800 mb-2">🧘‍♀️ Breathing Benefits</h4>
        <ul className="text-blue-700 text-sm space-y-1">
          <li>• Reduces stress and anxiety instantly</li>
          <li>• Improves focus and mental clarity</li>
          <li>• Activates your body's relaxation response</li>
          <li>• Boosts oxygen flow to your brain</li>
        </ul>
      </Card>
    </div>
  );
};