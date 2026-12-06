const MUTED_STORAGE_KEY = "rg-ambient-birds-muted";
const HINT_STORAGE_KEY = "rg-sound-hint-dismissed";

let muted = false;
let unlocked = false;
let initializedFromStorage = false;
const listeners = new Set<() => void>();

function ensureInit() {
  if (initializedFromStorage || typeof window === "undefined") return;
  initializedFromStorage = true;
  try {
    muted = window.localStorage.getItem(MUTED_STORAGE_KEY) === "1";
  } catch {
    muted = false;
  }
}

function emit() {
  for (const fn of listeners) fn();
}

export function isMuted(): boolean {
  ensureInit();
  return muted;
}

export function isUnlocked(): boolean {
  return unlocked;
}

export function setUnlocked(next: boolean): void {
  if (unlocked === next) return;
  unlocked = next;
  emit();
}

export function toggleMuted(): void {
  ensureInit();
  muted = !muted;
  try {
    window.localStorage.setItem(MUTED_STORAGE_KEY, muted ? "1" : "0");
  } catch {
    // ignore storage quota errors
  }
  emit();
}

export function subscribeAudio(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function isHintDismissed(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.sessionStorage.getItem(HINT_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function dismissHint(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(HINT_STORAGE_KEY, "1");
  } catch {
    // ignore
  }
}
