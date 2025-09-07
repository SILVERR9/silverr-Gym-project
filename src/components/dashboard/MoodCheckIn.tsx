import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface MoodCheckInProps {
  onComplete: (mood: number, energy: number, stress: number) => void;
}

const moodEmojis = ['😢', '😕', '😐', '😊', '😄'];
const moodLabels = ['Terrible', 'Poor', 'Okay', 'Good', 'Great'];

export const MoodCheckIn: React.FC<MoodCheckInProps> = ({ onComplete }) => {
  const [mood, setMood] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [stress, setStress] = useState(3);

  const handleSubmit = () => {
    onComplete(mood, energy, stress);
  };

  return (
    <Card className="mb-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">How are you feeling today?</h3>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Mood</label>
          <div className="flex justify-between items-center mb-2">
            {moodEmojis.map((emoji, index) => (
              <button
                key={index}
                onClick={() => setMood(index + 1)}
                className={`text-3xl p-2 rounded-full transition-all duration-200 ${
                  mood === index + 1 ? 'bg-purple-100 scale-125' : 'hover:bg-gray-100'
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
          <p className="text-center text-sm text-gray-600">{moodLabels[mood - 1]}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Energy Level</label>
          <input
            type="range"
            min="1"
            max="5"
            value={energy}
            onChange={(e) => setEnergy(parseInt(e.target.value))}
            className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Stress Level</label>
          <input
            type="range"
            min="1"
            max="5"
            value={stress}
            onChange={(e) => setStress(parseInt(e.target.value))}
            className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>
      </div>

      <Button onClick={handleSubmit} className="w-full mt-6">
        Log Mood
      </Button>
    </Card>
  );
};