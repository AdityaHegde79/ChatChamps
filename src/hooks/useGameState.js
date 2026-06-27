import { useState, useEffect } from 'react';
import { achievementsList } from '../data/slangData';

const INITIAL_STATE = {
  xp: 0,
  level: 1,
  streak: 0,
  lastPlayed: null,
  unlockedAchievements: [],
  username: 'Newbie',
  avatar: '🤓',
};

const getStoredState = () => {
  try {
    const item = window.localStorage.getItem('gameState');
    return item ? JSON.parse(item) : INITIAL_STATE;
  } catch (error) {
    console.warn('Error reading localStorage', error);
    return INITIAL_STATE;
  }
};

export const useGameState = () => {
  const [gameState, setGameState] = useState(getStoredState);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem('gameState', JSON.stringify(gameState));
    } catch (error) {
      console.warn('Error setting localStorage', error);
    }
  }, [gameState]);

  // Check streak on load
  useEffect(() => {
    const checkStreak = () => {
      const today = new Date().toDateString();
      const lastPlayed = gameState.lastPlayed;

      if (!lastPlayed) return;

      const lastDate = new Date(lastPlayed);
      const diffTime = Math.abs(new Date(today) - lastDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays > 1) {
        // Streak broken
        setGameState(prev => ({ ...prev, streak: 0 }));
        showNotification("Streak broken! 😭 Starting over.", 'error');
      }
    };
    checkStreak();
  }, []);

  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const calculateLevel = (xp) => {
    return Math.floor(Math.sqrt(xp / 100)) + 1;
  };

  const addXP = (amount) => {
    setGameState(prev => {
      const newXP = prev.xp + amount;
      const newLevel = calculateLevel(newXP);
      const today = new Date().toDateString();
      let newStreak = prev.streak;

      if (prev.lastPlayed !== today) {
        newStreak += 1;
      }

      // Check achievements
      let newAchievements = [...prev.unlockedAchievements];
      
      if (newStreak === 3 && !newAchievements.includes('streak_3')) {
        newAchievements.push('streak_3');
        showNotification("Unlocked: On Fire! 🔥", 'success');
      }
      if (newStreak === 7 && !newAchievements.includes('streak_7')) {
        newAchievements.push('streak_7');
        showNotification("Unlocked: Unstoppable! ☄️", 'success');
      }
      if (newLevel >= 5 && !newAchievements.includes('level_5')) {
        newAchievements.push('level_5');
        showNotification("Unlocked: Rising Star! ⭐", 'success');
      }
      if (newLevel >= 10 && !newAchievements.includes('level_10')) {
        newAchievements.push('level_10');
        showNotification("Unlocked: Slang Lord! 👑", 'success');
      }

      if (newLevel > prev.level) {
        showNotification(`Level Up! You are now Level ${newLevel} 🎉`, 'success');
      }

      return {
        ...prev,
        xp: newXP,
        level: newLevel,
        streak: newStreak,
        lastPlayed: today,
        unlockedAchievements: newAchievements
      };
    });
  };

  const unlockAchievement = (id) => {
    if (!gameState.unlockedAchievements.includes(id)) {
      setGameState(prev => ({
        ...prev,
        unlockedAchievements: [...prev.unlockedAchievements, id]
      }));
      const achievement = achievementsList.find(a => a.id === id);
      if (achievement) {
         showNotification(`Unlocked: ${achievement.title} ${achievement.icon}`, 'success');
      }
    }
  };

  const updateProfile = (updates) => {
    setGameState(prev => ({ ...prev, ...updates }));
    showNotification("Profile updated! ✨", 'success');
  };

  return {
    gameState,
    addXP,
    unlockAchievement,
    updateProfile,
    notification
  };
};
