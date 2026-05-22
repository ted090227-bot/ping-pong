/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class RetroAudioSynth {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  private init() {
    if (!this.ctx) {
      // Handle browser compatibility
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMuted(mute: boolean) {
    this.isMuted = mute;
  }

  playOscillator(type: OscillatorType, freq: number, duration: number, startVol: number, endVol: number = 0, pitchChange: number = 0) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      
      if (pitchChange !== 0) {
        osc.frequency.exponentialRampToValueAtTime(freq + pitchChange, this.ctx.currentTime + duration);
      }

      gain.gain.setValueAtTime(startVol, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(Math.max(endVol, 0.0001), this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.warn('Retro audio playback failed', e);
    }
  }

  playBounce() {
    // Standard blocky retro bumper sound (low transient)
    this.playOscillator('square', 180, 0.08, 0.15, 0.001);
  }

  playPlayerHit() {
    // Quick rising laser-bleep
    this.playOscillator('square', 320, 0.12, 0.2, 0.01, 150);
  }

  playCpuHit() {
    // High piercing metal bleep
    this.playOscillator('square', 440, 0.1, 0.15, 0.01, -100);
  }

  playPlayerScore() {
    // Upward arpeggio chord of 2 notes
    setTimeout(() => this.playOscillator('triangle', 523.25, 0.12, 0.25, 0.01, 200), 0);
    setTimeout(() => this.playOscillator('triangle', 659.25, 0.16, 0.25, 0.01, 300), 80);
  }

  playCpuScore() {
    // Decelerating sad retro noise / buzz
    this.playOscillator('sawtooth', 220, 0.35, 0.2, 0.001, -120);
  }

  playVictory() {
    // Energetic retro chiptune arpeggio
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playOscillator('square', freq, 0.2, 0.15, 0.01, 50);
      }, idx * 100);
    });
  }

  playFailure() {
    // Slow downward minor system sweep
    const notes = [220.00, 207.65, 196.00, 174.61];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playOscillator('sawtooth', freq, 0.25, 0.2, 0.01, -50);
      }, idx * 180);
    });
  }
}

export const audioSynth = new RetroAudioSynth();
