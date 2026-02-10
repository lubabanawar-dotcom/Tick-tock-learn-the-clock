import React from 'react';
import { Theme } from '../types';
import { getThemeColors } from '../utils/themeUtils';
import { soundManager } from '../utils/soundUtils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'legend';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  theme?: Theme;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  theme = 'pastel',
  className = '', 
  onClick,
  ...props 
}) => {
  // Explicitly cast theme to Theme to resolve the string assignment error
  const colors = getThemeColors(theme as Theme);
  
  const baseStyles = "font-bold rounded-2xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md flex items-center justify-center gap-2";
  
  let variantStyles = "";
  switch (variant) {
    case 'primary': variantStyles = colors.buttonPrimary; break;
    case 'secondary': variantStyles = colors.buttonSecondary; break;
    case 'outline': variantStyles = colors.buttonOutline; break;
    case 'danger': variantStyles = colors.buttonDanger; break;
    case 'legend': variantStyles = colors.buttonLegend; break;
  }

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-xl",
    xl: "px-10 py-6 text-2xl w-full"
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      soundManager.play('click');
      if (onClick) onClick(e);
  };

  return (
    <button 
      className={`${baseStyles} ${variantStyles} ${sizes[size]} ${className}`}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
