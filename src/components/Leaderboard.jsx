import React, { useState } from 'react';
import { mockLeaderboard } from '../data/mockLeaderboard';

const Leaderboard = ({ gameState, setView }) => {
  const [sortBy, setSortBy] = useState('xp'); // 'xp', 'streak', 'level'

  // Add current user to leaderboard for display
  const allUsers = [...mockLeaderboard, {
    id: 'current_user',
    username: gameState.username,
    xp: gameState.xp,
    level: gameState.level,
    streak: gameState.streak,
    avatar: gameState.avatar,
    isCurrentUser: true
  }];

  const sortedUsers = allUsers.sort((a, b) => b[sortBy] - a[sortBy]).slice(0, 10);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-4 gap-6 w-full max-w-4xl mx-auto">
      <div className="flex w-full justify-between items-center mb-4">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonGreen">
          Hall of Fame
        </h2>
        <button onClick={() => setView('home')} className="text-gray-400 hover:text-white transition-colors">
          ← Back
        </button>
      </div>

      <div className="glass-panel p-2 flex gap-2 w-full md:w-auto">
        <button 
          onClick={() => setSortBy('xp')}
          className={`px-6 py-2 rounded-lg font-bold transition-colors ${sortBy === 'xp' ? 'bg-neonBlue text-black' : 'hover:bg-white/10'}`}
        >
          Highest XP
        </button>
        <button 
          onClick={() => setSortBy('streak')}
          className={`px-6 py-2 rounded-lg font-bold transition-colors ${sortBy === 'streak' ? 'bg-orange-500 text-white' : 'hover:bg-white/10'}`}
        >
          Longest Streak
        </button>
        <button 
          onClick={() => setSortBy('level')}
          className={`px-6 py-2 rounded-lg font-bold transition-colors ${sortBy === 'level' ? 'bg-neonPink text-white' : 'hover:bg-white/10'}`}
        >
          Max Level
        </button>
      </div>

      <div className="glass-panel w-full overflow-hidden">
        <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/10 text-sm font-bold text-gray-400">
          <div className="col-span-2 md:col-span-1 text-center">Rank</div>
          <div className="col-span-5 md:col-span-5">Slinger</div>
          <div className="col-span-5 md:col-span-6 grid grid-cols-3 text-center">
            <div>Level</div>
            <div>XP</div>
            <div>Streak</div>
          </div>
        </div>

        {sortedUsers.map((user, index) => (
          <div 
            key={user.id} 
            className={`grid grid-cols-12 gap-4 p-4 items-center border-b border-white/5 transition-colors ${
              user.isCurrentUser ? 'bg-white/10 border-l-4 border-l-neonPink' : 'hover:bg-white/5'
            }`}
          >
            <div className="col-span-2 md:col-span-1 text-center font-black text-xl">
              {index === 0 ? '👑' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
            </div>
            <div className="col-span-5 md:col-span-5 flex items-center gap-3">
              <span className="text-2xl">{user.avatar}</span>
              <span className={`font-bold truncate ${user.isCurrentUser ? 'text-neonPink' : ''}`}>
                {user.username}
                {user.isCurrentUser && ' (You)'}
              </span>
            </div>
            <div className="col-span-5 md:col-span-6 grid grid-cols-3 text-center font-mono">
              <div className="text-neonBlue">{user.level}</div>
              <div className="text-green-400">{user.xp.toLocaleString()}</div>
              <div className="text-orange-400 flex items-center justify-center gap-1">
                {user.streak} <span className="text-xs">🔥</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
