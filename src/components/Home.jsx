import React from 'react';
import { Play, TrendingUp, Trophy, User } from 'lucide-react';

const Home = ({ gameState, setView }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 p-4">
      <div className="text-center space-y-4 animate-float">
        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neonPink via-purple-500 to-neonBlue">
          Slang Slingers
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 font-medium">Master the modern dialect, no cap.</p>
      </div>

      <div className="glass-panel p-8 w-full max-w-2xl flex flex-col items-center gap-6">
        <div className="flex gap-4 items-center">
          <span className="text-6xl">{gameState.avatar}</span>
          <div>
            <h2 className="text-3xl font-bold">{gameState.username}</h2>
            <p className="text-neonBlue font-semibold">Level {gameState.level} • {gameState.xp} XP</p>
          </div>
        </div>

        <div className="flex w-full justify-between gap-4 mt-4">
          <div className="flex-1 glass-panel p-4 flex flex-col items-center justify-center gap-2">
            <span className="text-3xl">🔥</span>
            <span className="text-2xl font-bold">{gameState.streak} Days</span>
            <span className="text-sm text-gray-400">Current Streak</span>
          </div>
          <div className="flex-1 glass-panel p-4 flex flex-col items-center justify-center gap-2">
            <span className="text-3xl">🏆</span>
            <span className="text-2xl font-bold">{gameState.unlockedAchievements.length}</span>
            <span className="text-sm text-gray-400">Achievements</span>
          </div>
        </div>

        <button 
          onClick={() => setView('challenge')}
          className="neon-btn w-full bg-gradient-to-r from-neonPink to-purple-600 text-white text-xl py-4 mt-4 flex items-center justify-center gap-3"
        >
          <Play size={24} /> START SLINGING SLANG
        </button>

        <div className="grid grid-cols-2 gap-4 w-full mt-4">
          <button onClick={() => setView('leaderboard')} className="neon-btn glass-panel text-white py-3 flex items-center justify-center gap-2 hover:bg-white/20">
            <TrendingUp size={20} /> Leaderboard
          </button>
          <button onClick={() => setView('profile')} className="neon-btn glass-panel text-white py-3 flex items-center justify-center gap-2 hover:bg-white/20">
            <User size={20} /> Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
