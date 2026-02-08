
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 py-4 px-6 mb-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/40">
            <span className="text-2xl">🎭</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Feels<span className="text-indigo-500">App</span>
          </h1>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">How it works</a>
          <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Privacy</a>
          <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">History</a>
        </nav>
      </div>
    </header>
  );
};
