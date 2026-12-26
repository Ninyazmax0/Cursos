/** Small original synthesizer: a looping pentatonic garden motif and action cues. */
export class AudioSystem {
  constructor() {
    this.context = null;
    this.master = null;
    this.enabled = false;
    this.timer = null;
    this.noteIndex = 0;
    this.melody = [220, 261.63, 329.63, 392, 329.63, 293.66, 261.63, 196];
  }

  async toggle() {
    if (!this.enabled) {
      const AudioContextClass = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!AudioContextClass) return false;
      this.context ??= new AudioContextClass();
      this.master ??= this.context.createGain();
      this.master.gain.setValueAtTime(0, this.context.currentTime);
      this.master.connect(this.context.destination);
      await this.context.resume();
      this.master.gain.cancelScheduledValues(this.context.currentTime);
      this.master.gain.setTargetAtTime(0.18, this.context.currentTime, 0.12);
      this.enabled = true;
      this.#startMelody();
    } else {
      this.enabled = false;
      clearInterval(this.timer);
      this.timer = null;
      this.master?.gain.setTargetAtTime(0, this.context.currentTime, 0.08);
    }
    return this.enabled;
  }

  #tone(frequency, duration = 0.28, volume = 0.12, type = 'sine', delay = 0) {
    if (!this.enabled || !this.context || !this.master) return;
    const now = this.context.currentTime + delay;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.03);
  }

  #startMelody() {
    if (this.timer) clearInterval(this.timer);
    const play = () => {
      const frequency = this.melody[this.noteIndex % this.melody.length];
      this.#tone(frequency, 1.05, 0.022, 'sine');
      if (this.noteIndex % 4 === 0) this.#tone(frequency / 2, 1.45, 0.018, 'triangle', 0.04);
      this.noteIndex += 1;
    };
    play();
    this.timer = setInterval(play, 720);
  }

  playAction(action) {
    if (!this.enabled) return;
    if (action === 'regar') {
      this.#tone(660, 0.2, 0.09, 'sine');
      this.#tone(880, 0.28, 0.07, 'sine', 0.08);
    } else if (action === 'recoger') {
      this.#tone(587.33, 0.18, 0.1, 'triangle');
      this.#tone(880, 0.32, 0.085, 'sine', 0.09);
    } else if (action === 'abrir' || action === 'activar') {
      this.#tone(196, 0.3, 0.08, 'triangle');
      this.#tone(392, 0.42, 0.07, 'sine', 0.11);
      this.#tone(523.25, 0.52, 0.05, 'sine', 0.2);
    } else if (action === 'saltar') {
      this.#tone(440, 0.16, 0.055, 'triangle');
      this.#tone(587.33, 0.22, 0.05, 'sine', 0.06);
    } else if (action === 'mover') {
      this.#tone(330, 0.07, 0.022, 'triangle');
    }
  }

  playVictory() {
    if (!this.enabled) return;
    [392, 493.88, 587.33, 783.99].forEach((frequency, index) => this.#tone(frequency, 0.5, 0.07, 'sine', index * 0.1));
  }

  destroy() {
    clearInterval(this.timer);
    this.timer = null;
    this.enabled = false;
    this.context?.close();
    this.context = null;
    this.master = null;
  }
}
