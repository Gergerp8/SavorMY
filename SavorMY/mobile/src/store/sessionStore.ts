import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type SessionState = {
  demo_token: string | null;
  profile_id: string | null;
  display_name: string | null;

  setDemoSession: (args: { demo_token: string; profile_id: string; display_name?: string | null }) => void;
  logout: () => void;
};

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      demo_token: null,
      profile_id: null,
      display_name: null,

      setDemoSession: ({ demo_token, profile_id, display_name }) =>
        set({ demo_token, profile_id, display_name: display_name ?? null }),

      logout: () => set({ demo_token: null, profile_id: null, display_name: null }),
    }),
    {
      name: "savormy.session",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
