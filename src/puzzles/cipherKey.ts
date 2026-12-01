import { useSyncExternalStore } from 'react';

/**
 * How far the cipher wheel on screen is turned, shared so a stage below the wheel can read its
 * coded labels through it as the player turns. Purely presentational: the server never sees it.
 */
let current = 0;
const listeners = new Set<() => void>();

export const cipherKey = {
  get: () => current,
  set(k: number) {
    if (k === current) return;
    current = k;
    listeners.forEach((l) => l());
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

export const useCipherKey = () => useSyncExternalStore(cipherKey.subscribe, cipherKey.get, cipherKey.get);
