import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Profile {
  name: string;
  email: string;
  phone: string;
}

interface ProfileState {
  profile: Profile;
  updateProfile: (updates: Partial<Profile>) => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profile: {
        name: "Guest User",
        email: "",
        phone: "",
      },
      updateProfile: (updates) =>
        set((state) => ({
          profile: { ...state.profile, ...updates },
        })),
    }),
    { name: "nyumba-profile" }
  )
);
