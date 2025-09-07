import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
import { DailyQuest } from '../../types';
import { Target, Star, Clock } from 'lucide-react';

interface DailyQuestsProps {
  quests: DailyQuest[];
  onStartGame: (gameType: string) => void;
}

export const DailyQuests: React.FC<DailyQuestsProps> = ({ quests, onStartGame }) => {
  const completedQuests = quests.filter(q => q.completed).length;
  const totalQuests = quests.length;

  const getQuestIcon = (type: string) => {
    switch (type) {
      case 'breathing': return '🫁';
      case 'focus': return '🎯';
      case 'creativity': return '🎨';
      case 'mood-boost': return '⚡';
      case 'combo': return '🌟';
      default: return '📝';
    }
  };

  const getQuestColor = (completed: boolean) => {
    return completed ? 'from-green-500 to-emerald-500' : 'from-purple-500 to-blue-500';
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Target size={20} className="text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-800">Today's Mind Quests</h3>
        </div>
        <div className="flex items-center space-x-1 text-sm">
          <Clock size={14} className="text-gray-500" />
          <span className="text-gray-600">Resets daily</span>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Daily Progress</span>
          <span>{completedQuests}/{totalQuests} completed</span>
        </div>
        <ProgressBar 
          progress={(completedQuests / totalQuests) * 100} 
          color="purple" 
        />
      </div>

      <div className="space-y-3">
        {quests.map((quest) => (
          <div
            key={quest.id}
            className={`p-4 rounded-xl border-2 transition-all duration-200 ${
              quest.completed 
                ? 'border-green-200 bg-green-50' 
                : 'border-purple-200 bg-purple-50 hover:border-purple-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{getQuestIcon(quest.type)}</div>
                <div>
                  <h4 className="font-semibold text-gray-800">{quest.title}</h4>
                  <p className="text-gray-600 text-sm">{quest.description}</p>
                </div>
              </div>
              
              <div className="text-right">
                {quest.completed ? (
                  <div className="flex items-center text-green-600 font-semibold">
                    <Star size={16} className="mr-1" />
                    +{quest.xpReward} XP
                  </div>
                ) : (
                  <Button
                    size="sm"
                    onClick={() => onStartGame(quest.type === 'combo' ? 'breathing' : quest.type)}
                    className="text-xs"
                  >
                    Start
                  </Button>
                )}
              </div>
            </div>
            
            {!quest.completed && (
              <div className="mt-3">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Progress</span>
                  <span>{quest.progress}/{quest.target}</span>
                </div>
                <ProgressBar 
                  progress={(quest.progress / quest.target) * 100} 
                  color="blue" 
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {completedQuests === totalQuests && (
        <div className="mt-4 p-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl text-white text-center">
          <div className="text-2xl mb-2">🎉</div>
          <div className="font-semibold">All quests completed!</div>
          <div className="text-sm opacity-90">You're on fire today! Come back tomorrow for new challenges.</div>
        </div>
      )}
    </Card>
  );
};