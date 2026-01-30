import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type ThemeMode = "system" | "light" | "dark";

type AppState = {
  theme: ThemeMode;
  locale: "en" | "ms";
  debug: boolean;

  toggleTheme: () => void;
  setTheme: (t: ThemeMode) => void;
  toggleLocale: () => void;
  setDebug: (v: boolean) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: "system",
      locale: "ms",
      debug: true,

      toggleTheme: () => {
        const cur = get().theme;
        const next: ThemeMode = cur === "system" ? "light" : cur === "light" ? "dark" : "system";
        set({ theme: next });
      },
      setTheme: (t) => set({ theme: t }),

      toggleLocale: () => set({ locale: get().locale === "ms" ? "en" : "ms" }),

      setDebug: (v) => set({ debug: v }),
    }),
    {
      name: "savormy.app",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
