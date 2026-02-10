import React, { useMemo } from 'react';
import Button from './Button';
import { Theme } from '../types';
import { getThemeColors } from '../utils/themeUtils';
import { soundManager } from '../utils/soundUtils';
import { Trophy, RefreshCw, Home, Star, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ResultsProps {
  score: number;
  total: number;
  theme: Theme;
  onRestart: () => void;
  onHome: () => void;
}

const Results: React.FC<ResultsProps> = ({ score, total, theme, onRestart, onHome }) => {
  const colors = getThemeColors(theme);
  
  React.useEffect(() => {
    if (score > 2) {
      soundManager.play('win');
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: theme === 'cheerful' 
          ? ['#60A5FA', '#4ADE80', '#F87171'] 
          : theme === 'vintage'
            ? ['#F59E0B', '#78716C', '#000000']
            : ['#F472B6', '#A855F7', '#fbbf24']
      });
    }
  }, [score, theme]);

  const resultData = useMemo(() => {
    if (score === total) {
      const messages = [
        "Time Master!",
        "Unstoppable!",
        "Perfect Score! You're a Clock Wizard!",
        "Amazing! You know every second!",
        "Clock Captain! You nailed it!"
      ];
      return {
        message: messages[Math.floor(Math.random() * messages.length)],
        icon: <Trophy size={64} className="text-yellow-500" />
      };
    } else if (score >= total / 2) {
      const messages = [
        "Great Job!",
        "So close to perfect!",
        "You're getting really good at this!",
        "Keep it up, you're doing great!",
        "Fantastic effort!"
      ];
      return {
        message: messages[Math.floor(Math.random() * messages.length)],
        icon: <Star size={64} className="text-yellow-400 fill-yellow-400" />
      };
    } else {
      const messages = [
        "Keep Practicing!",
        "Don't give up, try again!",
        "Practice makes perfect!",
        "You'll get it next time!",
        "Time is on your side, keep learning!"
      ];
      return {
        message: messages[Math.floor(Math.random() * messages.length)],
        icon: <Heart size={64} className="text-pink-500 fill-pink-500" />
      };
    }
  }, [score, total]);

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto animate-fade-in">
      <div className={`${colors.cardBg} backdrop-blur-sm p-8 rounded-3xl shadow-xl border-4 border-white w-full text-center relative overflow-hidden transition-colors duration-500`}>
        
        {/* Decorative background circle */}
        <div className={`absolute -top-20 -left-20 w-40 h-40 ${colors.accentBg} rounded-full blur-3xl opacity-50`}></div>
        <div className={`absolute -bottom-20 -right-20 w-40 h-40 ${colors.accentBg} rounded-full blur-3xl opacity-50`}></div>

        <div className="relative z-10">
          <div className="inline-block p-4 rounded-full bg-yellow-100 border-4 border-yellow-300 mb-6 animate-bounce">
            {resultData.icon}
          </div>

          <h2 className={`text-3xl font-black ${colors.textPrimary} mb-2 leading-tight`}>{resultData.message}</h2>
          
          <div className={`text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br ${theme === 'cheerful' ? 'from-blue-500 to-green-600' : theme === 'vintage' ? 'from-stone-700 to-amber-600' : 'from-pink-500 to-purple-600'} my-6 drop-shadow-sm`}>
            {score}/{total}
          </div>

          <p className={`${colors.textSecondary} font-medium mb-8`}>
            You got {score} out of {total} questions correct!
          </p>

          <div className="space-y-3">
            <Button variant="primary" size="lg" theme={theme} className="w-full" onClick={onRestart}>
              <RefreshCw size={20} /> Play Again
            </Button>
            <Button variant="outline" size="lg" theme={theme} className="w-full" onClick={onHome}>
              <Home size={20} /> Main Menu
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;