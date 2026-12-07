"use client";

export type SoundSlot =
  | "swipe"
  | "snap"
  | "select"
  | "tab-hover"
  | "tab-select"
  | "link-hover"
  | "back"
  | "to-top"
  | "image-press"
  | "photo-hover"
  | "photo-open"
  | "photo-close";

interface SlotConfig {
  file: string;
  gain: number;
  gap?: number;
  voices?: number;
}

const SLOTS: Record<SoundSlot, SlotConfig> = {
  swipe: { file: "button-1", gain: 1.25, gap: 0.035, voices: 5 },
  snap: { file: "button-1", gain: 1.4062 },
  select: { file: "natural-tap-2", gain: 1.25 },
  "tab-hover": { file: "natural-tap-1", gain: 0.3125, gap: 0.04, voices: 2 },
  "tab-select": { file: "whoosh-2", gain: 0.9375 },
  "link-hover": { file: "natural-tap-1", gain: 0.3125, gap: 0.04, voices: 2 },
  back: { file: "natural-tap-2", gain: 0.9375 },
  "to-top": { file: "button-5", gain: 1.1719 },
  "image-press": { file: "natural-tap-2", gain: 1.1719 },
  "photo-hover": { file: "natural-tap-1", gain: 0.3125, gap: 0.04, voices: 2 },
  "photo-open": { file: "whoosh-2", gain: 0.9375 },
  "photo-close": { file: "whoosh-2-reverse", gain: 0.9375 },
};

const LENGTH_SEC: Record<string, number> = {
  "button-1": 0.125,
  "button-5": 0.133,
  "natural-tap-1": 0.81,
  "natural-tap-2": 0.81,
  "whoosh-2": 0.75,
  "whoosh-2-reverse": 0.385,
};

const SOUND_KEY = "pf.sound";
const MASTER_GAIN = 1.5;

class GahanSoundEngine {
  private on = false;
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private buffers: Record<string, AudioBuffer | undefined> = {};
  private loading: Record<string, Promise<AudioBuffer | undefined> | undefined> = {};
  private lastPlayed: Record<string, number> = {};
  private activeVoices: Record<string, number> = {};
  private listeners = new Set<(enabled: boolean) => void>();

  constructor() {
    if (typeof window !== "undefined") {
      try {
        this.on = window.sessionStorage.getItem(SOUND_KEY) === "on";
      } catch {
        this.on = false;
      }
    }
  }

  public isEnabled(): boolean {
    return this.on;
  }

  public subscribe(listener: (enabled: boolean) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public setEnabled(enabled: boolean): void {
    this.on = enabled;
    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.setItem(SOUND_KEY, enabled ? "on" : "off");
      } catch {
        // ignore storage restrictions
      }
    }
    if (enabled) {
      this.wake();
      this.preloadAll();
    }
    for (const listener of this.listeners) {
      listener(this.on);
    }
  }

  public latency(): number {
    if (!this.ctx) return 0;
    return (this.ctx.outputLatency || this.ctx.baseLatency || 0) + 0.015;
  }

  public wake(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx({ latencyHint: "interactive" });
      } catch {
        this.ctx = new AudioCtx();
      }
      this.master = this.ctx.createGain();
      this.master.gain.value = MASTER_GAIN;
      if (this.ctx.createDynamicsCompressor) {
        const limiter = this.ctx.createDynamicsCompressor();
        limiter.threshold.value = -3;
        limiter.knee.value = 0;
        limiter.ratio.value = 20;
        limiter.attack.value = 0.002;
        limiter.release.value = 0.1;
        this.master.connect(limiter);
        limiter.connect(this.ctx.destination);
      } else {
        this.master.connect(this.ctx.destination);
      }
    }
    if (this.ctx.state !== "running") {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private load(file: string): Promise<AudioBuffer | undefined> {
    if (this.buffers[file]) return Promise.resolve(this.buffers[file]);
    if (this.loading[file]) return this.loading[file];
    const ctx = this.wake();
    if (!ctx) return Promise.resolve(undefined);

    const promise = fetch(`/sites/gahan/sounds/${file}.mp3`)
      .then((res) => {
        if (!res.ok) throw new Error(`Sound HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((buf) => ctx.decodeAudioData(buf))
      .then((decoded) => {
        this.buffers[file] = decoded;
        return decoded;
      })
      .catch(() => {
        delete this.loading[file];
        return undefined;
      });

    this.loading[file] = promise;
    return promise;
  }

  public preloadAll(): void {
    const seen = new Set<string>();
    for (const slot of Object.values(SLOTS)) {
      if (!seen.has(slot.file)) {
        seen.add(slot.file);
        void this.load(slot.file);
      }
    }
  }

  public play(slot: SoundSlot, opts?: { gain?: number; rate?: number }): number {
    if (!this.on || typeof window === "undefined") return 0;
    const cfg = SLOTS[slot];
    const now = performance.now() / 1000;
    if (cfg.gap && this.lastPlayed[slot] && now - this.lastPlayed[slot] < cfg.gap) {
      return 0;
    }
    this.lastPlayed[slot] = now;

    const ctx = this.wake();
    if (!ctx || !this.master) return 0;

    const buf = this.buffers[cfg.file];
    if (!buf) {
      void this.load(cfg.file);
      return (LENGTH_SEC[cfg.file] ?? 0.3) / (opts?.rate ?? 1);
    }

    const voices = this.activeVoices[cfg.file] ?? 0;
    if (cfg.voices && voices >= cfg.voices) {
      return 0;
    }

    const source = ctx.createBufferSource();
    source.buffer = buf;
    source.playbackRate.value = opts?.rate ?? 1;

    const gainNode = ctx.createGain();
    gainNode.gain.value = cfg.gain * (opts?.gain ?? 1);

    source.connect(gainNode);
    gainNode.connect(this.master);

    this.activeVoices[cfg.file] = voices + 1;
    source.onended = () => {
      this.activeVoices[cfg.file] = Math.max(0, (this.activeVoices[cfg.file] ?? 1) - 1);
    };
    source.start(0);
    return buf.duration / source.playbackRate.value;
  }
}

export const gahanSound = new GahanSoundEngine();
