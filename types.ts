export type Difficulty = 'easy' | 'medium' | 'hard' | 'legend';

export type Theme = 'pastel' | 'cheerful' | 'vintage';

export interface Time {
  hour: number;
  minute: number;
}

export interface Question {
  targetTime: Time;
  options: Time[];
  correctOptionIndex: number;
}

export type GameState = 'menu' | 'playing' | 'results';