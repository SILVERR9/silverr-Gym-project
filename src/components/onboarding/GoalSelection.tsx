import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Brain, Focus, Palette, Heart } from 'lucide-react';

interface GoalSelectionProps {
  onComplete: (goals: string[]) => void;
}

const goals = [
  { id: 'stress-relief', icon: Heart, title: 'Stress Relief', description: 'Calm your mind and reduce anxiety' },
  { id: 'focus', icon: Focus, title: 'Better Focus', description: 'Improve concentration and productivity' },
  { id: 'creativity', icon: Palette, title: 'Boost Creativity', description: 'Unlock your creative potential' },
  { id: 'overall', icon: Brain, title: 'Overall Wellness', description: 'Holistic mental fitness approach' }
];

export const GoalSelection: React.FC<GoalSelectionProps> = ({ onComplete }) => {
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  const toggleGoal = (goalId: string) => {
    setSelectedGoals(prev => 
      prev.includes(goalId) 
        ? prev.filter(id => id !== goalId)
        : [...prev, goalId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 px-6 py-12">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Choose Your Goals</h2>
          <p className="text-gray-600">Select what you'd like to focus on. You can always change these later.</p>
        </div>
        
        <div className="space-y-4 mb-8">
          {goals.map((goal) => {
            const Icon = goal.icon;
            const isSelected = selectedGoals.includes(goal.id);
            
            return (
              <Card
                key={goal.id}
                onClick={() => toggleGoal(goal.id)}
                className={`cursor-pointer border-2 transition-all duration-200 ${
                  isSelected 
                    ? 'border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 shadow-lg scale-105' 
                    : 'border-gray-200 hover:border-purple-300'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-full ${isSelected ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                    <Icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{goal.title}</h3>
                    <p className="text-gray-600 text-sm">{goal.description}</p>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
        
        <Button
          onClick={() => onComplete(selectedGoals)}
          disabled={selectedGoals.length === 0}
          className="w-full"
          size="lg"
        >
          Continue
        </Button>
      </div>
    </div>
  );
};