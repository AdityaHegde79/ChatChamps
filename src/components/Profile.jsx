import React, { useState } from 'react';
import { achievementsList } from '../data/slangData';

const avatars = ['🤓', '😎', '🔥', '🧢', '✨', '🍔', '⭐', '🧂', '👻', '💧', '👑', '👽'];

const Profile = ({ gameState, updateProfile, setView }) => {
  const [username, setUsername] = useState(gameState.username);
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    updateProfile({ username });
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-4 gap-6 w-full max-w-4xl mx-auto">
      <div className="flex w-full justify-between items-center mb-4">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          Your Profile
        </h2>
        <button onClick={() => setView('home')} className="text-gray-400 hover:text-white transition-colors">
          ← Back
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {/* Identity Panel */}
        <div className="glass-panel p-6 flex flex-col items-center gap-6 col-span-1">
          <div className="text-8xl relative group cursor-pointer">
            {gameState.avatar}
            <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-sm font-bold">Edit</span>
            </div>
          </div>
          
          <div className="w-full">
            <p className="text-sm text-gray-400 mb-2">Pick your vibe:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {avatars.map(a => (
                <button 
                  key={a}
                  onClick={() => updateProfile({ avatar: a })}
                  className={`text-2xl p-2 rounded-lg transition-transform ${gameState.avatar === a ? 'bg-white/20 scale-110 border border-white/40' : 'hover:scale-110 hover:bg-white/10'}`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full mt-4">
            <p className="text-sm text-gray-400 mb-2">Username:</p>
            {isEditing ? (
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-black/50 border border-white/20 rounded-lg px-3 py-2 text-white outline-none focus:border-neonPink"
                  maxLength={15}
                />
                <button onClick={handleSave} className="bg-neonPink px-4 py-2 rounded-lg font-bold">Save</button>
              </div>
            ) : (
              <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/10">
                <span className="font-bold text-xl">{gameState.username}</span>
                <button onClick={() => setIsEditing(true)} className="text-sm text-neonBlue">Edit</button>
              </div>
            )}
          </div>
        </div>

        {/* Stats & Achievements */}
        <div className="col-span-1 md:col-span-2 flex flex-col gap-6">
          <div className="glass-panel p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex flex-col items-center p-4 bg-white/5 rounded-xl border border-white/10">
              <span className="text-gray-400 text-sm">Level</span>
              <span className="text-3xl font-black text-neonBlue">{gameState.level}</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-white/5 rounded-xl border border-white/10">
              <span className="text-gray-400 text-sm">Total XP</span>
              <span className="text-3xl font-black text-neonPink">{gameState.xp}</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-white/5 rounded-xl border border-white/10">
              <span className="text-gray-400 text-sm">Top Streak</span>
              <span className="text-3xl font-black text-orange-500">{gameState.streak}🔥</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-white/5 rounded-xl border border-white/10">
              <span className="text-gray-400 text-sm">Badges</span>
              <span className="text-3xl font-black text-neonGreen">{gameState.unlockedAchievements.length}</span>
            </div>
          </div>

          <div className="glass-panel p-6 flex-1">
            <h3 className="text-2xl font-bold mb-4">Achievement Showcase</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {achievementsList.map(badge => {
                const isUnlocked = gameState.unlockedAchievements.includes(badge.id);
                return (
                  <div 
                    key={badge.id} 
                    className={`p-4 rounded-xl border flex flex-col items-center text-center transition-all ${
                      isUnlocked 
                        ? 'border-neonPink bg-neonPink/10 opacity-100' 
                        : 'border-white/10 bg-black/20 opacity-40 grayscale'
                    }`}
                  >
                    <span className="text-4xl mb-2">{badge.icon}</span>
                    <span className="font-bold text-sm">{badge.title}</span>
                    <span className="text-xs text-gray-400 mt-1">{badge.description}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
