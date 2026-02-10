import React, { useState } from 'react';
import { Question, Difficulty, Theme } from '../types';
import { formatTime } from '../utils/gameLogic';
import { getThemeColors } from '../utils/themeUtils';
import { soundManager } from '../utils/soundUtils';
import Clock from './Clock';
import Button from './Button';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';

interface QuizProps {
  questions: Question[];
  difficulty: Difficulty;
  theme: Theme;
  onComplete: (score: number) => void;
  onExit: () => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, difficulty, theme, onComplete, onExit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [shake, setShake] = useState(false);

  const currentQuestion = questions[currentIndex];
  const colors = getThemeColors(theme);

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;

    setSelectedOption(index);
    setIsAnswered(true);

    if (index === currentQuestion.correctOptionIndex) {
      soundManager.play('correct');
      setScore(prev => prev + 1);
    } else {
      soundManager.play('incorrect');
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      onComplete(isAnswered && selectedOption === currentQuestion.correctOptionIndex ? score + 1 : score);
    }
  };

  const finishQuiz = () => {
     onComplete(score);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 px-4">
        <button 
          onClick={onExit}
          className={`p-2 rounded-full bg-white/50 hover:bg-white ${colors.textSecondary} transition-colors`}
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex gap-2">
            {questions.map((_, idx) => (
                <div 
                    key={idx}
                    className={`h-3 w-3 rounded-full transition-colors ${
                        idx === currentIndex ? `${colors.progressBarCurrent} scale-125` : 
                        idx < currentIndex ? colors.progressBarCompleted : colors.progressBarFuture
                    }`} 
                />
            ))}
        </div>
        <div className={`${colors.headerBadgeBg} px-3 py-1 rounded-full ${colors.headerBadgeText} font-bold text-sm`}>
          {difficulty.toUpperCase()}
        </div>
      </div>

      {/* Game Card */}
      <div className={`${colors.cardBg} backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border-4 border-white/50 transition-colors duration-500`}>
        <div className={`p-8 flex flex-col items-center bg-gradient-to-b from-white/50 to-white/0`}>
          <h2 className={`text-2xl font-bold ${colors.textPrimary} mb-6`}>What time is it?</h2>
          
          <div className={`transition-transform duration-300 ${isAnswered && selectedOption === currentQuestion.correctOptionIndex ? 'scale-110' : ''} ${shake ? 'animate-shake' : ''}`}>
             <Clock time={currentQuestion.targetTime} size={280} theme={theme} />
          </div>
        </div>

        <div className={`p-6 ${colors.accentBg} grid grid-cols-2 gap-4 transition-colors duration-500`}>
          {currentQuestion.options.map((option, idx) => {
            let buttonVariant: 'outline' | 'primary' | 'danger' | 'secondary' = 'outline';

            if (isAnswered) {
              if (idx === currentQuestion.correctOptionIndex) {
                // We handle success style manually below to ensure it's always green regardless of theme
              } else if (idx === selectedOption) {
                buttonVariant = 'danger'; // Wrong selection
              }
            }

            // Custom styling for success state to ensure green across all themes
            const successClass = isAnswered && idx === currentQuestion.correctOptionIndex ? "!bg-green-500 !border-green-700 !text-white" : "";

            return (
              <Button
                key={idx}
                variant={buttonVariant}
                size="lg"
                theme={theme}
                onClick={() => handleOptionClick(idx)}
                className={`w-full text-3xl relative overflow-hidden ${successClass} ${isAnswered && idx !== currentQuestion.correctOptionIndex && idx !== selectedOption ? 'opacity-50' : ''}`}
                disabled={isAnswered}
              >
                {formatTime(option)}
                {isAnswered && idx === currentQuestion.correctOptionIndex && (
                    <CheckCircle2 className="absolute right-4 animate-bounce" />
                )}
                {isAnswered && idx === selectedOption && idx !== currentQuestion.correctOptionIndex && (
                    <XCircle className="absolute right-4 animate-pulse" />
                )}
              </Button>
            );
          })}
        </div>

        {isAnswered && (
          <div className={`p-4 bg-white border-t ${colors.accentBorder} flex justify-end animate-slide-up`}>
            <Button 
                variant="primary" 
                theme={theme}
                onClick={currentIndex === questions.length - 1 ? finishQuiz : handleNext}
                className="w-full md:w-auto"
            >
              {currentIndex === questions.length - 1 ? "Finish!" : "Next Question"}
            </Button>
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        .animate-shake {
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }
        @keyframes slide-up {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up {
            animation: slide-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Quiz;