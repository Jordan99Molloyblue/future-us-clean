import { getJSON, setJSON } from "./storage";

export type Profile = {
  name: string;
  bio: string;
  privateMode: boolean;
};

const KEY = "profile_v1";

export async function loadProfile(): Promise<Profile> {
  return getJSON<Profile>(KEY, {
    name: "Jordan",
    bio: "Optimistic explorer. Coffee + beach sunsets.",
    privateMode: false
  });
}

export async function saveProfile(p: Profile) {
  await setJSON(KEY, p);
}
