import React, { useState } from 'react';
import { GameState, Difficulty, Question, Theme } from './types';
import { generateQuiz } from './utils/gameLogic';
import { getThemeColors } from './utils/themeUtils';
import { soundManager } from './utils/soundUtils';
import MainMenu from './components/MainMenu';
import Quiz from './components/Quiz';
import Results from './components/Results';
import { Volume2, VolumeX } from 'lucide-react';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [theme, setTheme] = useState<Theme>('pastel');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [score, setScore] = useState(0);
  
  // Sound States
  const [isMuted, setIsMuted] = useState(false);

  const colors = getThemeColors(theme);

  const toggleSound = () => {
    const newVal = !isMuted;
    setIsMuted(newVal);
    soundManager.setMuted(newVal);
  };

  const startGame = (selectedDifficulty: Difficulty) => {
    setDifficulty(selectedDifficulty);
    setQuestions(generateQuiz(selectedDifficulty));
    setScore(0);
    setGameState('playing');
  };

  const handleQuizComplete = (finalScore: number) => {
    setScore(finalScore);
    setGameState('results');
  };

  const handleExit = () => {
    setGameState('menu');
  };

  const restartGame = () => {
    setQuestions(generateQuiz(difficulty));
    setScore(0);
    setGameState('playing');
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${colors.bgGradient} flex flex-col items-center justify-center p-4 transition-all duration-700 ease-in-out`}>
      
      {/* Sound Controls */}
      <div className="fixed top-4 right-4 z-50">
        <button 
          onClick={toggleSound}
          className={`p-3 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95 ${colors.cardBg} ${colors.textPrimary}`}
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>
      </div>

      {/* Background patterns - simplified for all themes */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-40">
        <div className={`absolute top-10 left-10 ${colors.textSecondary} opacity-20 transform -rotate-12 text-9xl font-bold`}>12</div>
        <div className={`absolute bottom-10 right-10 ${colors.textSecondary} opacity-20 transform rotate-12 text-9xl font-bold`}>6</div>
        <div className={`absolute top-1/2 left-10 ${colors.textSecondary} opacity-20 transform -rotate-45 text-9xl font-bold`}>9</div>
        <div className={`absolute top-1/4 right-20 ${colors.textSecondary} opacity-20 transform rotate-45 text-6xl font-bold`}>3</div>
      </div>

      <div className="relative z-10 w-full max-w-4xl">
        {gameState === 'menu' && (
          <MainMenu 
            onStartGame={startGame} 
            currentTheme={theme} 
            onThemeChange={setTheme} 
          />
        )}

        {gameState === 'playing' && (
          <Quiz 
            questions={questions} 
            difficulty={difficulty} 
            theme={theme}
            onComplete={handleQuizComplete}
            onExit={handleExit}
          />
        )}

        {gameState === 'results' && (
          <Results 
            score={score} 
            total={questions.length} 
            theme={theme}
            onRestart={restartGame}
            onHome={handleExit}
          />
        )}
      </div>
    </div>
  );
};

export default App;