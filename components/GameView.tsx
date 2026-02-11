
import React, { useState } from 'react';
import { Game } from '../types.ts';

interface GameViewProps {
  game: Game;
  onBack: () => void;
}

export const GameView: React.FC<GameViewProps> = ({ game, onBack }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    const iframe = document.getElementById('game-iframe');
    if (iframe) {
      if (!isFullscreen) {
        if (iframe.requestFullscreen) iframe.requestFullscreen();
      } else {
        if (document.exitFullscreen) document.exitFullscreen();
      }
      setIsFullscreen(!isFullscreen);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-slate-950 flex flex-col animate-in fade-in duration-300">
      <header className="bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h2 className="text-xl font-bold text-white leading-tight">{game.title}</h2>
            <p className="text-xs text-slate-400 uppercase tracking-widest">{game.category}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={toggleFullscreen}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-xl transition-all font-medium text-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            Fullscreen
          </button>
          <button 
            onClick={onBack}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-xl transition-all font-bold text-sm shadow-lg shadow-indigo-500/20"
          >
            Close
          </button>
        </div>
      </header>
      
      <main className="flex-1 relative bg-black">
        <iframe
          id="game-iframe"
          src={game.iframeUrl}
          className="absolute inset-0 w-full h-full border-0"
          allow="fullscreen; autoplay; encrypted-media"
          title={game.title}
        />
      </main>
      
      <footer className="bg-slate-900 border-t border-slate-800 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <p className="text-slate-500 text-xs italic">
            Disclaimer: Nebula Arcade acts as a gateway to unblocked games. All content belongs to its respective owners.
          </p>
          <div className="flex gap-4">
             <span className="flex items-center gap-1 text-yellow-500 font-bold text-sm">
               ★ ★ ★ ★ ★
             </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
