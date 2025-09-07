import React from 'react';
import { Navigation } from './Navigation';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentPage, onPageChange }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <main className="pb-20 px-4 pt-6 max-w-md mx-auto">
        {children}
      </main>
      <Navigation currentPage={currentPage} onPageChange={onPageChange} />
    </div>
  );
};