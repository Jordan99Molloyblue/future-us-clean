import { getJSON, setJSON } from "./storage";

export type ForecastItem = { id: string; when: number; topic: string; text: string };
const KEY = "forecast_history_v1";

export async function listHistory(): Promise<ForecastItem[]> {
  return getJSON<ForecastItem[]>(KEY, []);
}

export async function addHistory(item: Omit<ForecastItem, "id" | "when">) {
  const all = await listHistory();
  const next: ForecastItem = { id: String(Date.now()), when: Date.now(), ...item };
  all.unshift(next);
  await setJSON(KEY, all.slice(0, 20)); // keep last 20
}
