import React, { useState, useEffect } from 'react'
import Home from './components/Home'
import SlangChallenge from './components/SlangChallenge'
import Leaderboard from './components/Leaderboard'
import Profile from './components/Profile'
import { useGameState } from './hooks/useGameState'

function App() {
  const [view, setView] = useState('home'); // home, challenge, leaderboard, profile
  const { gameState, addXP, unlockAchievement, updateProfile, notification } = useGameState();
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Easter Egg keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'v' || e.key === 'V') {
        // Only trigger if not typing in an input
        if (document.activeElement.tagName !== 'INPUT') {
          setIsDarkMode(prev => !prev);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    
    // Console easter egg
    window.vibes = () => {
      console.log("%c✨ VIBE CHECK PASSED ✨", "color: #ff007f; font-size: 40px; font-weight: bold; text-shadow: 2px 2px 0 #00f0ff;");
      return "You found the secret!";
    };
    
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDarkMode ? 'bg-black hue-rotate-180 invert' : ''}`}>
      
      {/* Top Navigation / Status Bar */}
      <nav className="fixed top-0 w-full p-4 flex justify-between items-center z-40 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div 
          className="font-black text-xl cursor-pointer hover:text-neonPink transition-colors flex items-center gap-2"
          onClick={() => setView('home')}
        >
          <span className="text-2xl">🎮</span> SlangApp
        </div>
        <div className="flex gap-4 font-mono font-bold">
          <div className="flex items-center gap-1 text-orange-400">
            <span>🔥</span> {gameState.streak}
          </div>
          <div className="flex items-center gap-1 text-neonBlue">
            <span>⭐</span> Lvl {gameState.level}
          </div>
          <div 
            className="cursor-pointer hover:scale-110 transition-transform text-2xl ml-2"
            onClick={() => setView('profile')}
          >
            {gameState.avatar}
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="pt-20 pb-10 container mx-auto px-4 relative z-10">
        {view === 'home' && (
          <Home gameState={gameState} setView={setView} />
        )}
        {view === 'challenge' && (
          <SlangChallenge 
            addXP={addXP} 
            unlockAchievement={unlockAchievement} 
            setView={setView} 
          />
        )}
        {view === 'leaderboard' && (
          <Leaderboard gameState={gameState} setView={setView} />
        )}
        {view === 'profile' && (
          <Profile gameState={gameState} updateProfile={updateProfile} setView={setView} />
        )}
      </main>

      {/* Notifications overlay */}
      {notification && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
          <div className={`px-6 py-3 rounded-full font-bold shadow-2xl backdrop-blur-md border ${
            notification.type === 'success' ? 'bg-green-500/80 border-green-300 text-white' : 
            notification.type === 'error' ? 'bg-red-500/80 border-red-300 text-white' : 
            'bg-white/20 border-white/50 text-white'
          }`}>
            {notification.message}
          </div>
        </div>
      )}
      
      {/* Easter Egg hint */}
      {isDarkMode && (
        <div className="fixed bottom-2 right-2 text-xs opacity-50 text-white z-50">
          Dark Mode Activated (Press V to toggle)
        </div>
      )}
    </div>
  )
}

export default App
