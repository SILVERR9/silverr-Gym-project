import React from 'react';
import { Button } from '../ui/Button';
import { Brain, Sparkles, Heart } from 'lucide-react';

interface WelcomeProps {
  onNext: () => void;
}

export const Welcome: React.FC<WelcomeProps> = ({ onNext }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 flex flex-col items-center justify-center px-6 text-white">
      <div className="text-center">
        <div className="flex items-center justify-center mb-8">
          <div className="bg-white/20 p-6 rounded-full backdrop-blur-sm">
            <Brain size={64} className="text-white" />
          </div>
        </div>
        
        <h1 className="text-4xl font-bold mb-4">SilverrGym</h1>
        <p className="text-xl mb-8 text-purple-100">
          Your Mental Fitness Journey Starts Here
        </p>
        
        <div className="space-y-6 mb-12">
          <div className="flex items-center space-x-4">
            <div className="bg-white/20 p-3 rounded-full">
              <Sparkles size={24} />
            </div>
            <div className="text-left">
              <h3 className="font-semibold">Daily Challenges</h3>
              <p className="text-purple-100 text-sm">5-minute games to boost your mental wellness</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="bg-white/20 p-3 rounded-full">
              <Heart size={24} />
            </div>
            <div className="text-left">
              <h3 className="font-semibold">Mood Tracking</h3>
              <p className="text-purple-100 text-sm">AI-powered insights to improve your day</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="bg-white/20 p-3 rounded-full">
              <Brain size={24} />
            </div>
            <div className="text-left">
              <h3 className="font-semibold">Level Up</h3>
              <p className="text-purple-100 text-sm">Earn XP and unlock new challenges</p>
            </div>
          </div>
        </div>
        
        <Button 
          onClick={onNext}
          className="w-full bg-white text-purple-600 hover:bg-gray-50 font-bold text-lg py-4"
        >
          Get Started
        </Button>
      </div>
    </div>
  );
};