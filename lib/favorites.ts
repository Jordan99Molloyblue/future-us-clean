import { getJSON, setJSON } from "./storage";

export type Favorite = { id: string; name: string; subtitle?: string };

const KEY = "favorites_v1";

export async function listFavorites(): Promise<Favorite[]> {
  return getJSON<Favorite[]>(KEY, []);
}

export async function addFavorite(f: Favorite): Promise<void> {
  const all = await listFavorites();
  if (all.some(x => x.id === f.id)) return; // no dupes
  all.unshift(f);
  await setJSON(KEY, all);
}

export async function removeFavorite(id: string): Promise<void> {
  const all = await listFavorites();
  await setJSON(KEY, all.filter(x => x.id !== id));
}

export async function clearFavorites(): Promise<void> {
  await setJSON(KEY, []);
}
