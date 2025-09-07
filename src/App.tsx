import React, { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { Welcome } from './components/onboarding/Welcome';
import { GoalSelection } from './components/onboarding/GoalSelection';
import { DashboardHome } from './components/dashboard/DashboardHome';
import { GameHub } from './components/games/GameHub';
import { BreathingChallenge } from './components/games/BreathingChallenge';
import { FocusTimer } from './components/games/FocusTimer';
import { CreativitySpark } from './components/games/CreativitySpark';
import { MoodBoost } from './components/games/MoodBoost';
import { Leaderboard } from './components/leaderboard/Leaderboard';
import { ProgressDashboard } from './components/progress/ProgressDashboard';
import { useGameState } from './hooks/useGameState';

type AppState = 'welcome' | 'goals' | 'app';
type Page = 'home' | 'games' | 'leaderboard' | 'progress' | 'profile';
type GameType = 'breathing' | 'focus' | 'creativity' | 'mood-boost' | null;

function App() {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [currentGame, setCurrentGame] = useState<GameType>(null);
  const { completeGameSession, updateStreak } = useGameState();

  const handleWelcomeNext = () => {
    setAppState('goals');
  };

  const handleGoalsComplete = (goals: string[]) => {
    setAppState('app');
  };

  const handleGameStart = (gameType: string) => {
    setCurrentGame(gameType as GameType);
  };

  const handleGameComplete = (score: number, xp: number) => {
    const session = {
      gameType: currentGame!,
      duration: currentGame === 'focus' ? 25 : 5,
      score,
      xpEarned: xp,
      completedAt: new Date().toISOString()
    };
    
    completeGameSession(session);
    updateStreak();
    setCurrentGame(null);
    setCurrentPage('home');
  };

  const handleGameBack = () => {
    setCurrentGame(null);
  };

  const handlePageChange = (page: Page) => {
    setCurrentPage(page);
    setCurrentGame(null);
  };

  // Onboarding Flow
  if (appState === 'welcome') {
    return <Welcome onNext={handleWelcomeNext} />;
  }

  if (appState === 'goals') {
    return <GoalSelection onComplete={handleGoalsComplete} />;
  }

  // Game Views
  if (currentGame) {
    switch (currentGame) {
      case 'breathing':
        return (
          <Layout currentPage={currentPage} onPageChange={handlePageChange}>
            <BreathingChallenge onComplete={handleGameComplete} onBack={handleGameBack} />
          </Layout>
        );
      case 'focus':
        return (
          <Layout currentPage={currentPage} onPageChange={handlePageChange}>
            <FocusTimer onComplete={handleGameComplete} onBack={handleGameBack} />
          </Layout>
        );
      case 'creativity':
        return (
          <Layout currentPage={currentPage} onPageChange={handlePageChange}>
            <CreativitySpark onComplete={handleGameComplete} onBack={handleGameBack} />
          </Layout>
        );
      case 'mood-boost':
        return (
          <Layout currentPage={currentPage} onPageChange={handlePageChange}>
            <MoodBoost onComplete={handleGameComplete} onBack={handleGameBack} />
          </Layout>
        );
    }
  }

  // Main App Views
  return (
    <Layout currentPage={currentPage} onPageChange={handlePageChange}>
      {currentPage === 'home' && <DashboardHome onStartGame={handleGameStart} />}
      {currentPage === 'games' && <GameHub onGameSelect={handleGameStart} onBack={() => setCurrentPage('home')} />}
      {currentPage === 'leaderboard' && <Leaderboard />}
      {currentPage === 'progress' && <ProgressDashboard />}
      {currentPage === 'profile' && (
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Profile</h2>
          <p className="text-gray-600">Coming soon! Customize your experience here.</p>
        </div>
      )}
    </Layout>
  );
}

export default App;