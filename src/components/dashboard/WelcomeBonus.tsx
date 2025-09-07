import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Gift, Zap, Star } from 'lucide-react';

interface WelcomeBonusProps {
  onStartGame: (gameType: string) => void;
}

export const WelcomeBonus: React.FC<WelcomeBonusProps> = ({ onStartGame }) => {
  return (
    <Card className="bg-gradient-to-r from-pink-500 to-purple-600 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
      
      <div className="relative z-10">
        <div className="flex items-center mb-4">
          <Gift size={24} className="mr-3" />
          <h3 className="text-xl font-semibold">Welcome Bonus! 🎁</h3>
        </div>
        
        <p className="mb-4 text-pink-100">
          Complete your first 60-second breathing challenge and get an instant XP boost + unlock your first achievement!
        </p>
        
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex items-center text-yellow-300">
            <Star size={16} className="mr-1" />
            <span className="font-semibold">+50 XP Bonus</span>
          </div>
          <div className="flex items-center text-yellow-300">
            <Zap size={16} className="mr-1" />
            <span className="font-semibold">First Achievement</span>
          </div>
        </div>
        
        <Button
          onClick={() => onStartGame('breathing')}
          className="bg-white text-purple-600 hover:bg-gray-100 w-full font-bold"
        >
          Claim Your Welcome Bonus! 🚀
        </Button>
      </div>
    </Card>
  );
};