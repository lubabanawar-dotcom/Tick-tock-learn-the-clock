import { Theme } from '../types';

export interface ThemeColors {
  bgGradient: string;
  textPrimary: string;
  textSecondary: string;
  accentBg: string;
  accentBorder: string;
  cardBg: string;
  
  // Clock SVG Colors (Hex)
  clockFace: string;
  clockNumber: string;
  clockHand: string;
  clockMarker: string;

  // Button Tailwind Classes
  buttonPrimary: string;
  buttonSecondary: string;
  buttonOutline: string;
  buttonDanger: string;
  buttonLegend: string;

  // Quiz Specific
  progressBarCurrent: string;
  progressBarFuture: string;
  progressBarCompleted: string; // usually green for all
  headerBadgeBg: string;
  headerBadgeText: string;
}

export const getThemeColors = (theme: Theme): ThemeColors => {
  switch (theme) {
    case 'cheerful':
      return {
        bgGradient: 'from-sky-300 via-white to-green-300',
        textPrimary: 'text-blue-900',
        textSecondary: 'text-blue-700',
        accentBg: 'bg-blue-100',
        accentBorder: 'border-blue-300',
        cardBg: 'bg-white/95',
        clockFace: '#FFFFFF',
        clockNumber: '#1e40af', // blue-800
        clockHand: '#dc2626',   // red-600
        clockMarker: '#15803d', // green-700
        buttonPrimary: 'bg-blue-600 text-white hover:bg-blue-500 border-b-4 border-blue-800 hover:border-blue-700',
        buttonSecondary: 'bg-green-500 text-white hover:bg-green-400 border-b-4 border-green-700 hover:border-green-600',
        buttonOutline: 'bg-white text-blue-700 border-2 border-blue-200 hover:bg-blue-50',
        buttonDanger: 'bg-red-500 text-white hover:bg-red-400 border-b-4 border-red-700',
        buttonLegend: 'bg-violet-600 text-white hover:bg-violet-500 border-b-4 border-violet-800',
        progressBarCurrent: 'bg-blue-500',
        progressBarFuture: 'bg-blue-200',
        progressBarCompleted: 'bg-green-400',
        headerBadgeBg: 'bg-blue-100',
        headerBadgeText: 'text-blue-800'
      };
    case 'vintage':
      return {
        bgGradient: 'from-stone-300 via-gray-200 to-amber-200',
        textPrimary: 'text-stone-900',
        textSecondary: 'text-stone-700',
        accentBg: 'bg-amber-100',
        accentBorder: 'border-amber-300',
        cardBg: 'bg-[#FDFBF7]/95',
        clockFace: '#FFFFFF',
        clockNumber: '#000000',
        clockHand: '#000000',
        clockMarker: '#d97706', // amber-600
        buttonPrimary: 'bg-stone-800 text-white hover:bg-stone-700 border-b-4 border-black hover:border-stone-600',
        buttonSecondary: 'bg-amber-600 text-white hover:bg-amber-500 border-b-4 border-amber-800 hover:border-amber-700',
        buttonOutline: 'bg-white text-stone-700 border-2 border-stone-300 hover:bg-stone-100',
        buttonDanger: 'bg-red-800 text-white hover:bg-red-700 border-b-4 border-red-950',
        buttonLegend: 'bg-slate-900 text-white hover:bg-slate-800 border-b-4 border-black',
        progressBarCurrent: 'bg-stone-700',
        progressBarFuture: 'bg-stone-300',
        progressBarCompleted: 'bg-amber-500',
        headerBadgeBg: 'bg-stone-200',
        headerBadgeText: 'text-stone-800'
      };
    case 'pastel':
    default:
      return {
        bgGradient: 'from-pink-200 via-purple-200 to-indigo-200',
        textPrimary: 'text-purple-900',
        textSecondary: 'text-purple-600',
        accentBg: 'bg-pink-100',
        accentBorder: 'border-pink-300',
        cardBg: 'bg-white/80',
        clockFace: '#FBCFE8',
        clockNumber: '#581C87',
        clockHand: '#475569',
        clockMarker: '#581C87',
        buttonPrimary: 'bg-purple-600 text-white hover:bg-purple-500 border-b-4 border-purple-800 hover:border-purple-700',
        buttonSecondary: 'bg-pink-400 text-white hover:bg-pink-300 border-b-4 border-pink-600 hover:border-pink-500',
        buttonOutline: 'bg-white text-purple-700 border-2 border-purple-200 hover:bg-purple-50',
        buttonDanger: 'bg-red-500 text-white hover:bg-red-400 border-b-4 border-red-700',
        buttonLegend: 'bg-indigo-600 text-white hover:bg-indigo-500 border-b-4 border-indigo-800',
        progressBarCurrent: 'bg-purple-600',
        progressBarFuture: 'bg-purple-200',
        progressBarCompleted: 'bg-green-400',
        headerBadgeBg: 'bg-purple-100',
        headerBadgeText: 'text-purple-700'
      };
  }
};