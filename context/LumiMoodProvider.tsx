import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

export type LumiMood = "neutral" | "romantic" | "excited" | "calm" | "curious";

type Ctx = { mood: LumiMood; setMood: (m: LumiMood) => void; cycleMood: () => void };

const LumiMoodContext = createContext<Ctx | undefined>(undefined);
const ORDER: LumiMood[] = ["neutral", "romantic", "excited", "calm", "curious"];

export function LumiMoodProvider({ children }: { children: React.ReactNode }) {
  const [mood, setMood] = useState<LumiMood>("romantic");
  const cycleMood = useCallback(() => {
    setMood((prev) => ORDER[(ORDER.indexOf(prev) + 1) % ORDER.length]);
  }, []);
  const value = useMemo(() => ({ mood, setMood, cycleMood }), [mood, cycleMood]);
  return <LumiMoodContext.Provider value={value}>{children}</LumiMoodContext.Provider>;
}

export function useLumiMood() {
  const ctx = useContext(LumiMoodContext);
  if (!ctx) throw new Error("useLumiMood must be used within LumiMoodProvider");
  return ctx;
}

export default LumiMoodProvider;
