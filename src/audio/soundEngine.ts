class SurinameSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private sfxEnabled = true;
  private ambientEnabled = false;
  private volume = 0.72;
  private lastHoverAt = 0;

  private ambientActive = false;
  private ambientTimer: number | null = null;
  private windSource: AudioBufferSourceNode | null = null;

  public unlock(): void {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxEnabled ? 1 : 0;
      this.sfxGain.connect(this.masterGain);

      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.value = this.ambientEnabled ? 0.32 : 0;
      this.ambientGain.connect(this.masterGain);

      this.noiseBuffer = this.createPinkNoiseBuffer(this.ctx, 3);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    if (this.ambientEnabled && !this.ambientActive) {
      this.startAmbientLoop();
    }
  }

  private createPinkNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0,
      b1 = 0,
      b2 = 0,
      b3 = 0,
      b4 = 0,
      b5 = 0,
      b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(enabled ? 1 : 0, this.ctx.currentTime, 0.04);
    }
  }

  public setAmbientEnabled(enabled: boolean): void {
    this.ambientEnabled = enabled;
    this.unlock();
    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.setTargetAtTime(enabled ? 0.32 : 0, this.ctx.currentTime, 0.25);
    }
    if (enabled && !this.ambientActive) {
      this.startAmbientLoop();
    } else if (!enabled && this.ambientActive) {
      this.stopAmbientLoop();
    }
  }

  public setVolume(val: number): void {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  private playFilteredNoise(
    duration: number,
    filterType: BiquadFilterType,
    freqStart: number,
    freqEnd: number,
    q: number,
    gainPeak: number,
    delay = 0
  ): void {
    if (!this.ctx || !this.sfxGain || !this.noiseBuffer || !this.sfxEnabled) return;
    const now = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(freqStart, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    filter.Q.value = q;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + Math.min(0.025, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    src.start(now, Math.random() * 1.5);
    src.stop(now + duration + 0.03);
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType,
    gainPeak: number,
    delay = 0
  ): void {
    if (!this.ctx || !this.sfxGain || !this.sfxEnabled) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), now + duration);
    }

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick(): void {
    this.unlock();
    this.playTone(460, 170, 0.055, 'triangle', 0.16);
    this.playFilteredNoise(0.03, 'bandpass', 1800, 900, 2, 0.12);
  }

  public playHover(): void {
    if (!this.ctx || !this.sfxEnabled) return;
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 140) return;
    this.lastHoverAt = nowMs;
    this.playTone(620, 740, 0.035, 'sine', 0.04);
  }

  public playSealBreak(): void {
    this.unlock();
    // Crisp wax snap + brittle fragments
    this.playTone(320, 95, 0.09, 'sawtooth', 0.22);
    this.playFilteredNoise(0.11, 'highpass', 2400, 1100, 1.8, 0.35);
    this.playFilteredNoise(0.08, 'bandpass', 3200, 1600, 3.0, 0.25, 0.06);
    this.playTone(540, 220, 0.045, 'square', 0.08, 0.05);
  }

  public playLidOpen(): void {
    this.unlock();
    // Latch click + wooden hinge creak
    this.playTone(220, 110, 0.07, 'triangle', 0.18);
    if (!this.ctx || !this.sfxGain || !this.sfxEnabled) return;
    const now = this.ctx.currentTime + 0.12;
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(118, now);
    osc.frequency.linearRampToValueAtTime(142, now + 0.38);
    osc.frequency.linearRampToValueAtTime(98, now + 0.78);
    osc.frequency.linearRampToValueAtTime(126, now + 1.05);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 390;
    filter.Q.value = 6.5;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.13, now + 0.18);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.72);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 1.2);
  }

  public playPaperRustle(): void {
    this.unlock();
    this.playFilteredNoise(0.22, 'bandpass', 1900, 3100, 1.4, 0.22);
    this.playFilteredNoise(0.18, 'highpass', 2400, 1500, 1.2, 0.15, 0.08);
  }

  public playEnvelopeOpen(): void {
    this.unlock();
    this.playFilteredNoise(0.14, 'bandpass', 2200, 1400, 1.5, 0.24);
    this.playFilteredNoise(0.28, 'bandpass', 1500, 2800, 1.2, 0.2, 0.12);
  }

  public playMapUnfold(): void {
    this.unlock();
    this.playFilteredNoise(0.18, 'bandpass', 1400, 2400, 1.2, 0.22, 0);
    this.playFilteredNoise(0.24, 'bandpass', 1800, 2900, 1.4, 0.24, 0.14);
    this.playFilteredNoise(0.2, 'lowpass', 1200, 700, 1.0, 0.18, 0.32);
  }

  public playCardFlip(): void {
    this.unlock();
    this.playFilteredNoise(0.09, 'bandpass', 2500, 1400, 1.8, 0.22);
    this.playTone(380, 240, 0.05, 'sine', 0.07);
  }

  public playPageTurn(): void {
    this.unlock();
    this.playFilteredNoise(0.19, 'bandpass', 2000, 3400, 1.6, 0.2);
  }

  public playPostcardMove(): void {
    this.unlock();
    this.playFilteredNoise(0.12, 'bandpass', 1700, 2600, 1.5, 0.18);
  }

  public playRibbonOpen(): void {
    this.unlock();
    this.playFilteredNoise(0.28, 'highpass', 2800, 4200, 2.2, 0.14);
    this.playMapUnfold();
  }

  public playBanknoteRustle(): void {
    this.unlock();
    this.playFilteredNoise(0.14, 'highpass', 2800, 1800, 2.0, 0.24);
    this.playTone(900, 620, 0.04, 'triangle', 0.04, 0.04);
  }

  public playCoinClink(): void {
    this.unlock();
    this.playTone(2340, 2310, 0.38, 'sine', 0.11, 0);
    this.playTone(3620, 3590, 0.32, 'sine', 0.08, 0.01);
    this.playTone(4910, 4870, 0.24, 'sine', 0.05, 0.02);
  }

  public playFolderOpen(): void {
    this.unlock();
    this.playTone(180, 95, 0.08, 'triangle', 0.16);
    this.playFilteredNoise(0.26, 'bandpass', 1300, 2100, 1.2, 0.24, 0.05);
  }

  public playTablePlace(): void {
    this.unlock();
    // Warm wooden thud
    this.playTone(135, 58, 0.14, 'sine', 0.28);
    this.playTone(210, 82, 0.09, 'triangle', 0.16);
    this.playFilteredNoise(0.06, 'lowpass', 650, 260, 1.0, 0.18);
  }

  public playArtifactOpen(type: string): void {
    switch (type) {
      case 'envelope':
        this.playEnvelopeOpen();
        break;
      case 'map':
        this.playMapUnfold();
        break;
      case 'card':
        this.playCardFlip();
        break;
      case 'ribbon':
        this.playRibbonOpen();
        break;
      case 'book':
        this.playPageTurn();
        break;
      case 'postcard':
        this.playPostcardMove();
        break;
      case 'festival':
        this.playCardFlip();
        break;
      case 'recipe':
        this.playPaperRustle();
        break;
      case 'banknote':
        this.playBanknoteRustle();
        setTimeout(() => this.playCoinClink(), 120);
        break;
      case 'folder':
        this.playFolderOpen();
        break;
      default:
        this.playPaperRustle();
    }
  }

  public playCompletion(): void {
    this.unlock();
    // Warm major-9th marimba-like cinematic chord progression
    const notes = [261.63, 329.63, 392.0, 493.88, 587.33]; // C4 E4 G4 B4 D5
    notes.forEach((freq, idx) => {
      this.playTone(freq, freq, 1.6, 'sine', 0.11, idx * 0.14);
      this.playTone(freq * 2, freq * 2, 0.8, 'triangle', 0.035, idx * 0.14);
    });
  }

  private startAmbientLoop(): void {
    if (!this.ctx || !this.ambientGain || !this.noiseBuffer || this.ambientActive) return;
    this.ambientActive = true;

    // Gentle rainforest breeze
    const wind = this.ctx.createBufferSource();
    wind.buffer = this.noiseBuffer;
    wind.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 460;

    const windGain = this.ctx.createGain();
    windGain.gain.value = 0.25;

    wind.connect(filter);
    filter.connect(windGain);
    windGain.connect(this.ambientGain);
    wind.start();
    this.windSource = wind;

    // Occasional soft tropical bird calls
    const scheduleBird = () => {
      if (!this.ambientActive || !this.ctx || !this.ambientGain) return;
      if (this.ambientEnabled) {
        const now = this.ctx.currentTime;
        const baseFreq = 1650 + Math.random() * 900;
        const chirpCount = 2 + Math.floor(Math.random() * 2);
        for (let i = 0; i < chirpCount; i++) {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          const t0 = now + i * 0.16;
          osc.frequency.setValueAtTime(baseFreq, t0);
          osc.frequency.exponentialRampToValueAtTime(baseFreq * (1.2 + Math.random() * 0.2), t0 + 0.06);
          osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.92, t0 + 0.11);

          gain.gain.setValueAtTime(0.0001, t0);
          gain.gain.linearRampToValueAtTime(0.06, t0 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12);

          osc.connect(gain);
          gain.connect(this.ambientGain);
          osc.start(t0);
          osc.stop(t0 + 0.14);
        }
      }
      this.ambientTimer = window.setTimeout(scheduleBird, 3200 + Math.random() * 4800);
    };

    this.ambientTimer = window.setTimeout(scheduleBird, 1400);
  }

  private stopAmbientLoop(): void {
    this.ambientActive = false;
    if (this.ambientTimer !== null) {
      clearTimeout(this.ambientTimer);
      this.ambientTimer = null;
    }
    if (this.windSource) {
      try {
        this.windSource.stop();
      } catch {
        // Ignore already stopped
      }
      this.windSource.disconnect();
      this.windSource = null;
    }
  }

  public dispose(): void {
    this.stopAmbientLoop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const soundEngine = new SurinameSoundEngine();
