import { clearFavorites } from "./favorites";
import { setJSON } from "./storage";

export async function clearDemoData() {
  // favorites
  await clearFavorites();
  // forecast history
  await setJSON("forecast_history_v1", []);
  // profile
  await setJSON("profile_v1", {
    name: "Jordan",
    bio: "Optimistic explorer. Coffee + beach sunsets.",
    privateMode: false
  });
}
