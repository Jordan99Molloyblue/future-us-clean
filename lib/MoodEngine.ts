import { LumiMood } from "../context/LumiMoodProvider";
import { gradients, palette } from "../theme/palette";

export function moodToGradient(mood: LumiMood): string[] {
  switch (mood) {
    case "romantic":
      return [palette.pink, palette.blue];
    case "excited":
      return [palette.gold, palette.pink];
    case "calm":
      return [palette.cyan, "#1B2B4A"];
    case "curious":
      return [palette.blue, "#182A3F"];
    default:
      return gradients.cosmic;
  }
}

export function nextMood(current: LumiMood): LumiMood {
  const order: LumiMood[] = ["neutral", "romantic", "excited", "calm", "curious"];
  return order[(order.indexOf(current) + 1) % order.length];
}
