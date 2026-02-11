
import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar.tsx';
import { GameCard } from './components/GameCard.tsx';
import { GameView } from './components/GameView.tsx';
import { GAMES_DATA } from './data/games.ts';
import { Game, GameCategory } from './types.ts';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<GameCategory>(GameCategory.ALL);
  const [activeGame, setActiveGame] = useState<Game | null>(null);

  const categories = Object.values(GameCategory);

  const filteredGames = useMemo(() => {
    return GAMES_DATA.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            game.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === GameCategory.ALL || game.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-200">
      <Navbar 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        onLogoClick={() => {
          setSearchQuery('');
          setSelectedCategory(GameCategory.ALL);
        }}
      />

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8">
        {/* Banner Section */}
        {!searchQuery && selectedCategory === GameCategory.ALL && (
          <div className="mb-12 relative overflow-hidden rounded-3xl bg-indigo-900/20 border border-indigo-500/30 p-8 md:p-12">
            <div className="relative z-10 max-w-2xl">
              <span className="inline-block bg-indigo-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-[0.2em] mb-4">
                Featured Game
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
                Experience Infinite <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Gaming Freedom</span>
              </h2>
              <p className="text-indigo-200/70 text-lg mb-8 max-w-lg">
                Play the most popular unblocked games directly in your browser with no downloads, no fees, and no restrictions.
              </p>
              <button 
                onClick={() => setActiveGame(GAMES_DATA[0])}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-8 rounded-2xl transition-all shadow-xl shadow-indigo-500/20"
              >
                Start Playing
              </button>
            </div>
            {/* Abstract Background Element */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500 rounded-full blur-[120px]" />
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8 items-center">
          <span className="text-slate-500 text-sm mr-2 font-medium">Categories:</span>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
                selectedCategory === cat 
                ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/10' 
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Game Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredGames.length > 0 ? (
            filteredGames.map(game => (
              <GameCard 
                key={game.id} 
                game={game} 
                onPlay={(g) => setActiveGame(g)} 
              />
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-slate-800">
                <svg className="w-10 h-10 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No games found</h3>
              <p className="text-slate-500">Try adjusting your search or category filters.</p>
            </div>
          )}
        </div>
      </main>

      <footer className="mt-20 border-t border-slate-900 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="font-bold text-white uppercase tracking-widest text-sm">ILikeGlueYums Arcade</span>
            </div>
            <p className="text-slate-500 text-sm text-center md:text-left">
              The premium destination for web-based gaming.<br />
              All rights reserved &copy; 2024.
            </p>
          </div>
          <div className="flex gap-8 text-sm font-semibold text-slate-400">
            <a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      {activeGame && (
        <GameView 
          game={activeGame} 
          onBack={() => setActiveGame(null)} 
        />
      )}
    </div>
  );
};

export default App;
