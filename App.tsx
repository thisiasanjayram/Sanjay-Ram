
import React from 'react';
import { Header } from './components/Header';
import { AvatarEditor } from './components/AvatarEditor';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white">
      {/* Decorative Blur Backgrounds */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-indigo-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full"></div>
      </div>

      <Header />
      
      <main>
        <div className="max-w-4xl mx-auto text-center px-6 mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            Transform Yourself Into <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Digital Art
            </span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
            Experience the next generation of avatar creation. High-fidelity, artistic, and powered by Gemini.
          </p>
        </div>

        <AvatarEditor />
      </main>

      <footer className="py-12 border-t border-slate-900 mt-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎭</span>
            <p className="text-slate-400 text-sm font-medium">© 2024 FeelsApp. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-slate-500 hover:text-indigo-400 text-sm transition-colors">Twitter</a>
            <a href="#" className="text-slate-500 hover:text-indigo-400 text-sm transition-colors">Discord</a>
            <a href="#" className="text-slate-500 hover:text-indigo-400 text-sm transition-colors">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
