"use client";

import { create } from "zustand";

type AtmosState = {
  darkMode: boolean;
  hydration: number;
  musicPlaying: boolean;
  setDarkMode: (next: boolean) => void;
  setHydration: (value: number) => void;
  toggleMusic: () => void;
};

export const useAtmosStore = create<AtmosState>((set) => ({
  darkMode: true,
  hydration: 62,
  musicPlaying: true,
  setDarkMode: (next) => set({ darkMode: next }),
  setHydration: (value) => set({ hydration: value }),
  toggleMusic: () => set((state) => ({ musicPlaying: !state.musicPlaying }))
}));
