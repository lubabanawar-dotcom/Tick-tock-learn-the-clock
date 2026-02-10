import React from 'react';
import { Difficulty, Theme } from '../types';
import Button from './Button';
import { getThemeColors } from '../utils/themeUtils';
import { Clock as ClockIcon, Star, Zap, Brain, Palette, Crown } from 'lucide-react';

interface MainMenuProps {
  onStartGame: (difficulty: Difficulty) => void;
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ onStartGame, currentTheme, onThemeChange }) => {
  const colors = getThemeColors(currentTheme);

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto animate-fade-in">
      <div className={`${colors.cardBg} backdrop-blur-sm p-8 rounded-3xl shadow-xl border-4 border-white w-full text-center transition-colors duration-500`}>
        <div className={`${colors.accentBg} ${colors.accentBorder} p-4 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center border-4 transition-colors duration-500`}>
          <ClockIcon size={48} className={`${colors.textPrimary} animate-pulse`} />
        </div>
        
        <h1 className={`text-4xl font-extrabold ${colors.textPrimary} mb-2 tracking-tight`}>
          Tick-Tock:<br/>Learn the Clock
        </h1>
        <p className={`${colors.textSecondary} mb-8 font-medium`}>
          Master the clock in this fun quiz!
        </p>

        <div className="space-y-3 mb-8">
          <Button 
            variant="secondary" 
            size="lg" 
            theme={currentTheme}
            className="w-full justify-between group text-lg"
            onClick={() => onStartGame('easy')}
          >
            <span className="flex items-center gap-2">
              <Star className="group-hover:rotate-12 transition-transform" /> Easy
            </span>
            <span className="text-sm opacity-75 font-normal">1:00, 3:00...</span>
          </Button>

          <Button 
            variant="primary" 
            size="lg" 
            theme={currentTheme}
            className="w-full justify-between group text-lg"
            onClick={() => onStartGame('medium')}
          >
            <span className="flex items-center gap-2">
              <Zap className="group-hover:rotate-12 transition-transform" /> Medium
            </span>
            <span className="text-sm opacity-75 font-normal">2:30, 3:30...</span>
          </Button>

          <Button 
            variant="danger" 
            size="lg" 
            theme={currentTheme}
            className="w-full justify-between group text-lg"
            onClick={() => onStartGame('hard')}
          >
            <span className="flex items-center gap-2">
              <Brain className="group-hover:rotate-12 transition-transform" /> Hard
            </span>
            <span className="text-sm opacity-75 font-normal">5:05, 4:30...</span>
          </Button>

          <Button 
            variant="legend" 
            size="lg" 
            theme={currentTheme}
            className="w-full justify-between group text-lg"
            onClick={() => onStartGame('legend')}
          >
            <span className="flex items-center gap-2">
              <Crown className="group-hover:rotate-12 transition-transform" /> Legend
            </span>
            <span className="text-sm opacity-75 font-normal">3:42, 8:56...</span>
          </Button>
        </div>

        {/* Theme Selector */}
        <div className={`pt-6 border-t ${colors.accentBorder}`}>
          <div className={`flex items-center justify-center gap-2 mb-3 text-sm font-bold ${colors.textSecondary}`}>
            <Palette size={16} />
            <span>Select Theme</span>
          </div>
          <div className="flex justify-center gap-4">
            <button 
              onClick={() => onThemeChange('pastel')}
              className={`w-10 h-10 rounded-full border-4 shadow-sm transition-transform hover:scale-110 ${currentTheme === 'pastel' ? 'scale-110 ring-2 ring-purple-400 border-white' : 'border-white opacity-70 hover:opacity-100'}`}
              style={{ background: 'linear-gradient(135deg, #FBCFE8 0%, #C084FC 100%)' }}
              title="Pastel Pink"
            />
            <button 
              onClick={() => onThemeChange('cheerful')}
              className={`w-10 h-10 rounded-full border-4 shadow-sm transition-transform hover:scale-110 ${currentTheme === 'cheerful' ? 'scale-110 ring-2 ring-blue-400 border-white' : 'border-white opacity-70 hover:opacity-100'}`}
              style={{ background: 'linear-gradient(135deg, #93C5FD 0%, #4ADE80 100%)' }}
              title="Cheerful Blue/Green"
            />
            <button 
              onClick={() => onThemeChange('vintage')}
              className={`w-10 h-10 rounded-full border-4 shadow-sm transition-transform hover:scale-110 ${currentTheme === 'vintage' ? 'scale-110 ring-2 ring-amber-400 border-white' : 'border-white opacity-70 hover:opacity-100'}`}
              style={{ background: 'linear-gradient(135deg, #E7E5E4 0%, #D97706 100%)' }}
              title="Vintage Classic"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainMenu;