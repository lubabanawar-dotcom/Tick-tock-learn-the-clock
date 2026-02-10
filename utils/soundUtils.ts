export type SoundType = 'click' | 'correct' | 'incorrect' | 'win';

class SoundManager {
  private sounds: Record<SoundType, HTMLAudioElement>;
  private muted: boolean = false;

  constructor() {
    this.sounds = {
      click: new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'),
      correct: new Audio('https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3'),
      incorrect: new Audio('https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.mp3'),
      win: new Audio('https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3'), // Updated placeholder with another celebratory sound
    };

    // Use a clearer fanfare sound for the win
    this.sounds.win = new Audio('https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3');

    // Configure volumes
    this.sounds.click.volume = 0.5;
    this.sounds.win.volume = 0.7;

    // Preload
    Object.values(this.sounds).forEach(s => s.load());
  }

  play(name: SoundType) {
    if (this.muted) return;
    
    if (name === 'click') {
        const clone = this.sounds.click.cloneNode() as HTMLAudioElement;
        clone.volume = 0.5;
        clone.play().catch(() => {});
    } else {
        const audio = this.sounds[name];
        audio.pause();
        audio.currentTime = 0;
        audio.play().catch(e => console.warn("Audio play failed", e));
    }
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) {
       this.sounds.win.pause();
    }
  }
}

export const soundManager = new SoundManager();