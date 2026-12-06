class SoundEngine {
  private audioCtx: AudioContext | null = null;
  private engineOsc: OscillatorNode | null = null;
  private engineGain: GainNode | null = null;

  init() {
    if (this.audioCtx) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioCtx = new AudioCtx();

      this.engineOsc = this.audioCtx.createOscillator();
      this.engineGain = this.audioCtx.createGain();

      this.engineOsc.type = 'sawtooth';
      this.engineOsc.frequency.value = 55;

      const filter = this.audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 240;

      this.engineGain.gain.value = 0.04;

      this.engineOsc.connect(filter);
      filter.connect(this.engineGain);
      this.engineGain.connect(this.audioCtx.destination);

      this.engineOsc.start();
    } catch (e) {
      console.warn('AudioContext failed:', e);
    }
  }

  updateEngine(speedPercent: number, soundEnabled: boolean) {
    if (!this.audioCtx || !this.engineOsc || !this.engineGain) return;
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    if (!soundEnabled) {
      this.engineGain.gain.setTargetAtTime(0, this.audioCtx.currentTime, 0.1);
      return;
    }

    const baseFreq = 55;
    const targetFreq = baseFreq + speedPercent * 180;
    this.engineOsc.frequency.setTargetAtTime(targetFreq, this.audioCtx.currentTime, 0.1);

    const targetGain = Math.abs(speedPercent) > 0.05 ? 0.07 : 0.02;
    this.engineGain.gain.setTargetAtTime(targetGain, this.audioCtx.currentTime, 0.1);
  }

  playChime(soundEnabled: boolean) {
    if (!soundEnabled) return;
    try {
      this.init();
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
      if (!this.audioCtx) return;

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1046.5, this.audioCtx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.12, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.35);
    } catch (e) {}
  }
}

export const soundEngine = new SoundEngine();
