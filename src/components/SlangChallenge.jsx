import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { slangData } from '../data/slangData';

const SlangChallenge = ({ addXP, unlockAchievement, setView }) => {
  const [mode, setMode] = useState(null); // 'guess', 'fill', 'speed'
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameOver, setGameOver] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [fillAnswer, setFillAnswer] = useState('');

  // Setup game
  useEffect(() => {
    if (mode) {
      // Pick 10 random slang terms
      const shuffled = [...slangData].sort(() => 0.5 - Math.random());
      setQuestions(shuffled.slice(0, 10));
      setScore(0);
      setCurrentIndex(0);
      setGameOver(false);
      setSelectedAnswer(null);
      setFillAnswer('');
      if (mode === 'speed') setTimeLeft(60);
    }
  }, [mode]);

  // Speed round timer
  useEffect(() => {
    if (mode === 'speed' && !gameOver && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    } else if (mode === 'speed' && timeLeft === 0 && !gameOver) {
      handleGameOver();
    }
  }, [timeLeft, mode, gameOver]);

  const handleGameOver = () => {
    setGameOver(true);
    let xpEarned = score * 10;
    if (mode === 'speed') xpEarned = score * 15;
    
    addXP(xpEarned);
    unlockAchievement('first_game');
    
    if (score === 10 && mode === 'guess') unlockAchievement('perfect_guess');
    if (score === 10 && mode === 'speed') unlockAchievement('speed_demon');
    
    if (score >= 7) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const handleAnswer = (isCorrect) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
      // Optional sound effect
      // const audio = new Audio('/correct.mp3');
      // audio.play().catch(e => console.log('Audio play failed'));
    }
    
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSelectedAnswer(null);
        setFillAnswer('');
      } else {
        handleGameOver();
      }
    }, 500);
  };

  const handleGuessSelection = (option, isCorrect) => {
    if (selectedAnswer) return;
    setSelectedAnswer(option);
    handleAnswer(isCorrect);
  };

  const handleFillSubmit = (e) => {
    e.preventDefault();
    const currentQ = questions[currentIndex];
    const isCorrect = fillAnswer.toLowerCase().trim() === currentQ.term.toLowerCase().trim();
    handleAnswer(isCorrect);
  };

  if (!mode) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] p-4 gap-6 animate-float">
        <h2 className="text-4xl font-bold mb-8">Choose Your Vibe</h2>
        
        <button onClick={() => setMode('guess')} className="neon-btn w-full max-w-md bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-xl py-6 flex flex-col items-center">
          <span className="font-bold">Guess the Slang</span>
          <span className="text-sm font-normal opacity-80 mt-1">Pick the right answer (Easy)</span>
        </button>
        
        <button onClick={() => setMode('fill')} className="neon-btn w-full max-w-md bg-gradient-to-r from-purple-500 to-pink-600 text-white text-xl py-6 flex flex-col items-center">
          <span className="font-bold">Fill the Blank</span>
          <span className="text-sm font-normal opacity-80 mt-1">Type the missing word (Medium)</span>
        </button>
        
        <button onClick={() => setMode('speed')} className="neon-btn w-full max-w-md bg-gradient-to-r from-orange-500 to-red-600 text-white text-xl py-6 flex flex-col items-center">
          <span className="font-bold">Speed Round</span>
          <span className="text-sm font-normal opacity-80 mt-1">10 Qs in 60 sec (Hard AF)</span>
        </button>

        <button onClick={() => setView('home')} className="mt-8 text-gray-400 hover:text-white transition-colors">
          ← Back to Home
        </button>
      </div>
    );
  }

  if (gameOver) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] p-4 text-center">
        <div className="glass-panel p-8 max-w-md w-full">
          <h2 className="text-4xl font-bold mb-2">Game Over!</h2>
          <p className="text-xl mb-6">{score >= 7 ? 'You crushed it! 🔥' : 'Mid performance tbh 💀'}</p>
          
          <div className="text-6xl font-black mb-4 text-neonPink">{score}/10</div>
          <p className="text-neonBlue mb-8">+{mode === 'speed' ? score * 15 : score * 10} XP earned</p>
          
          <div className="flex flex-col gap-4">
            <button onClick={() => setMode(null)} className="neon-btn bg-white/10 hover:bg-white/20">
              Play Again
            </button>
            <button onClick={() => setView('home')} className="neon-btn bg-gradient-to-r from-neonPink to-purple-600">
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (questions.length === 0) return <div>Loading...</div>;

  const currentQ = questions[currentIndex];

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-4">
      <div className="w-full max-w-2xl flex justify-between items-center mb-6">
        <div className="glass-panel px-4 py-2 font-bold text-lg">
          Q: {currentIndex + 1}/10
        </div>
        {mode === 'speed' && (
          <div className={`glass-panel px-4 py-2 font-bold text-lg ${timeLeft < 10 ? 'text-red-500 animate-pulse' : 'text-neonGreen'}`}>
            ⏱️ {timeLeft}s
          </div>
        )}
        <div className="glass-panel px-4 py-2 font-bold text-lg text-neonBlue">
          Score: {score}
        </div>
      </div>

      <div className="glass-panel p-8 w-full max-w-2xl text-center">
        {mode === 'guess' && (
          <>
            <h3 className="text-2xl font-bold mb-8">What does <span className="text-neonPink">"{currentQ.term}"</span> mean?</h3>
            <div className="grid grid-cols-1 gap-4">
              {/* Generate some fake options plus the real one */}
              {[
                {text: currentQ.definition, correct: true},
                {text: slangData[(currentIndex + 1) % slangData.length].definition, correct: false},
                {text: slangData[(currentIndex + 2) % slangData.length].definition, correct: false},
                {text: slangData[(currentIndex + 3) % slangData.length].definition, correct: false}
              ].sort(() => Math.random() - 0.5).map((opt, i) => (
                <button 
                  key={i}
                  onClick={() => handleGuessSelection(opt.text, opt.correct)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    selectedAnswer === opt.text 
                      ? opt.correct 
                        ? 'bg-green-500/30 border-green-500' 
                        : 'bg-red-500/30 border-red-500'
                      : 'border-white/20 hover:bg-white/10'
                  }`}
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </>
        )}

        {(mode === 'fill' || mode === 'speed') && (
          <>
            <h3 className="text-2xl font-bold mb-6">Read the definition and enter the slang:</h3>
            <p className="text-xl mb-8 p-4 bg-white/5 rounded-lg border border-white/10">{currentQ.definition}</p>
            <form onSubmit={handleFillSubmit} className="flex gap-4">
              <input 
                type="text" 
                value={fillAnswer}
                onChange={(e) => setFillAnswer(e.target.value)}
                placeholder="Type the slang..."
                className="flex-1 bg-black/50 border border-white/20 rounded-xl px-6 py-4 text-xl outline-none focus:border-neonPink transition-colors"
                autoFocus
              />
              <button type="submit" className="neon-btn bg-neonPink">Submit</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default SlangChallenge;
