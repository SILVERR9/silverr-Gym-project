import React, { useState, useEffect } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Shuffle, Check } from 'lucide-react';

interface CreativitySparkProps {
  onComplete: (score: number, xp: number) => void;
  onBack: () => void;
}

const prompts = [
  "Invent a new holiday and describe how people would celebrate it",
  "Describe a world where colors have sounds",
  "Create a superhero whose power is making people smile",
  "Design a house that changes with your mood",
  "Write a story about a library where books come alive at night",
  "Imagine what clouds dream about",
  "Describe a restaurant that serves memories instead of food",
  "Create a new sport that can only be played in zero gravity",
  "Design a machine that translates animal thoughts",
  "Describe a city where every building tells a story"
];

const wordChallenges = [
  { words: ["Rainbow", "Keyboard", "Journey"], theme: "Connection" },
  { words: ["Ocean", "Clock", "Whisper"], theme: "Time & Space" },
  { words: ["Mirror", "Dream", "Garden"], theme: "Reflection" },
  { words: ["Mountain", "Story", "Light"], theme: "Adventure" },
  { words: ["Music", "River", "Memory"], theme: "Flow" }
];

export const CreativitySpark: React.FC<CreativitySparkProps> = ({ onComplete, onBack }) => {
  const [currentPrompt, setCurrentPrompt] = useState(prompts[0]);
  const [currentWordChallenge, setCurrentWordChallenge] = useState(wordChallenges[0]);
  const [response, setResponse] = useState('');
  const [challengeType, setChallengeType] = useState<'prompt' | 'word'>('prompt');
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      completeChallenge();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const newPrompt = () => {
    if (challengeType === 'prompt') {
      const newPromptIndex = Math.floor(Math.random() * prompts.length);
      setCurrentPrompt(prompts[newPromptIndex]);
    } else {
      const newChallengeIndex = Math.floor(Math.random() * wordChallenges.length);
      setCurrentWordChallenge(wordChallenges[newChallengeIndex]);
    }
    setResponse('');
  };

  const startChallenge = () => {
    setIsActive(true);
  };

  const completeChallenge = () => {
    setIsActive(false);
    const score = Math.min(100, Math.floor((response.length / 10) + (300 - timeLeft) / 3));
    const xp = Math.floor(score / 2);
    onComplete(score, xp);
  };

  const toggleChallengeType = () => {
    setChallengeType(prev => prev === 'prompt' ? 'word' : 'prompt');
    setResponse('');
    setTimeLeft(300);
    setIsActive(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <h2 className="text-xl font-bold text-gray-800">Creativity Spark</h2>
        <div></div>
      </div>

      <div className="flex justify-center">
        <div className="bg-gray-100 rounded-lg p-1 flex">
          <button
            onClick={toggleChallengeType}
            className={`px-4 py-2 rounded-md transition-all ${
              challengeType === 'prompt' 
                ? 'bg-white shadow text-purple-600 font-semibold' 
                : 'text-gray-600 hover:text-purple-600'
            }`}
          >
            Writing Prompt
          </button>
          <button
            onClick={toggleChallengeType}
            className={`px-4 py-2 rounded-md transition-all ${
              challengeType === 'word' 
                ? 'bg-white shadow text-purple-600 font-semibold' 
                : 'text-gray-600 hover:text-purple-600'
            }`}
          >
            Word Challenge
          </button>
        </div>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">
            {challengeType === 'prompt' ? 'Creative Writing' : 'Word Association'}
          </h3>
          <div className="text-2xl font-bold text-purple-600">{formatTime(timeLeft)}</div>
        </div>

        {challengeType === 'prompt' ? (
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-4">
            <p className="text-purple-800 font-medium">{currentPrompt}</p>
          </div>
        ) : (
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 mb-4">
            <h4 className="text-teal-800 font-semibold mb-2">Theme: {currentWordChallenge.theme}</h4>
            <div className="flex flex-wrap gap-2">
              {currentWordChallenge.words.map((word, index) => (
                <span key={index} className="bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {word}
                </span>
              ))}
            </div>
            <p className="text-teal-700 text-sm mt-2">
              Write a short story or description connecting these words
            </p>
          </div>
        )}

        <div className="flex justify-between mb-4">
          <Button onClick={newPrompt} variant="outline" size="sm" className="flex items-center space-x-2">
            <Shuffle size={16} />
            <span>New {challengeType === 'prompt' ? 'Prompt' : 'Challenge'}</span>
          </Button>
          
          {!isActive ? (
            <Button onClick={startChallenge} size="sm">Start Timer</Button>
          ) : (
            <Button onClick={completeChallenge} size="sm" className="flex items-center space-x-2">
              <Check size={16} />
              <span>Submit</span>
            </Button>
          )}
        </div>

        <textarea
          value={response}
          onChange={(e) => setResponse(e.target.value)}
          placeholder="Let your creativity flow... Write your response here!"
          className="w-full h-40 p-4 border border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />

        <div className="mt-2 text-sm text-gray-600 text-right">
          {response.length} characters
        </div>
      </Card>

      <Card className="bg-orange-50 border-orange-200">
        <h4 className="font-semibold text-orange-800 mb-2">✨ Creativity Tips</h4>
        <ul className="text-orange-700 text-sm space-y-1">
          <li>• Don't worry about perfection - just write!</li>
          <li>• Use all your senses in descriptions</li>
          <li>• Ask "What if...?" to spark new ideas</li>
          <li>• Let your imagination run wild</li>
        </ul>
      </Card>
    </div>
  );
};