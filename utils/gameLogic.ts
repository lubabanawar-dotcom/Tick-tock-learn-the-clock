import { Difficulty, Time, Question } from '../types';

// Helper to format time as string for comparison
export const formatTime = (t: Time): string => {
  const m = t.minute.toString().padStart(2, '0');
  return `${t.hour}:${m}`;
};

const getRandomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Helper to shuffle any array
const shuffle = <T>(array: T[]): T[] => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

// Generate all possible valid target times for a difficulty
const getDifficultyPool = (difficulty: Difficulty): Time[] => {
  const pool: Time[] = [];
  for (let h = 1; h <= 12; h++) {
    if (difficulty === 'easy') {
      pool.push({ hour: h, minute: 0 });
    } else if (difficulty === 'medium') {
      pool.push({ hour: h, minute: 30 });
    } else if (difficulty === 'hard') {
      for (let m = 0; m < 60; m += 5) {
        pool.push({ hour: h, minute: m });
      }
    } else { // legend
      for (let m = 0; m < 60; m++) {
        pool.push({ hour: h, minute: m });
      }
    }
  }
  return pool;
};

const generateRandomTimeForDifficulty = (difficulty: Difficulty): Time => {
  let h = getRandomInt(1, 12);
  let m = 0;
  if (difficulty === 'easy') m = 0;
  else if (difficulty === 'medium') m = 30;
  else if (difficulty === 'hard') m = getRandomInt(0, 11) * 5;
  else m = getRandomInt(0, 59);
  return { hour: h, minute: m };
};

const generateDistractors = (target: Time, difficulty: Difficulty): Time[] => {
  const distractors: Time[] = [];
  const targetStr = formatTime(target);

  const normalize = (h: number, m: number): Time => {
    let newM = m;
    let newH = h;
    while (newM < 0) { newM += 60; newH -= 1; }
    while (newM > 59) { newM -= 60; newH += 1; }
    while (newH < 1) newH += 12;
    while (newH > 12) newH -= 12;
    return { hour: newH, minute: newM };
  };

  // Add a simple off-hour distractor
  distractors.push(normalize(target.hour + (Math.random() > 0.5 ? 1 : -1), target.minute));

  if (difficulty === 'easy' || difficulty === 'medium') {
    // For Easy/Medium, since there are only 12 possibilities, 
    // we just pick other unique times from the pool
    const pool = getDifficultyPool(difficulty).filter(t => formatTime(t) !== targetStr);
    const shuffledPool = shuffle(pool);
    return shuffledPool.slice(0, 3);
  }

  // Hard/Legend can use more sophisticated logic
  if (difficulty === 'hard') {
    const offset = (Math.random() > 0.5 ? 5 : -5);
    distractors.push(normalize(target.hour, target.minute + offset));
    const minuteAsHour = Math.floor(target.minute / 5);
    if (minuteAsHour !== 0 && minuteAsHour <= 12) {
       distractors.push(normalize(minuteAsHour, target.hour * 5));
    }
  } else {
    const offset = (Math.random() > 0.5 ? 1 : -1);
    distractors.push(normalize(target.hour, target.minute + offset));
    const minStr = target.minute.toString().padStart(2, '0');
    const revMin = parseInt(minStr.split('').reverse().join(''));
    if (revMin < 60 && revMin !== target.minute) {
      distractors.push({ hour: target.hour, minute: revMin });
    }
  }

  // Fill and deduplicate
  const seen = new Set([targetStr]);
  const uniqueDistractors: Time[] = [];
  
  for (const d of distractors) {
    const s = formatTime(d);
    if (!seen.has(s)) {
      seen.add(s);
      uniqueDistractors.push(d);
    }
    if (uniqueDistractors.length === 3) break;
  }

  while (uniqueDistractors.length < 3) {
    let d = generateRandomTimeForDifficulty(difficulty);
    let s = formatTime(d);
    if (!seen.has(s)) {
      seen.add(s);
      uniqueDistractors.push(d);
    }
  }

  return uniqueDistractors;
};

export const generateQuiz = (difficulty: Difficulty): Question[] => {
  const fullPool = getDifficultyPool(difficulty);
  const shuffledTargets = shuffle(fullPool).slice(0, 10);
  
  return shuffledTargets.map(target => {
    const distractors = generateDistractors(target, difficulty);
    const options = shuffle([...distractors, target]);
    const correctOptionIndex = options.findIndex(o => o.hour === target.hour && o.minute === target.minute);

    return {
      targetTime: target,
      options,
      correctOptionIndex
    };
  });
};