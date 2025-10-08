export async function getForecastSummary(prompt: string, signal?: AbortSignal): Promise<string> {
  try {
    const key = process.env.EXPO_PUBLIC_OPENAI_KEY;
    if (!key) {
      // Offline demo
      await new Promise((r) => setTimeout(r, 600));
      return "🌟 Sample Forecast: A playful coffee date turns into a stargazing walk. Chemistry score: 8.6/10.";
    }
    const res = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: `Write a 3–4 sentence cute, optimistic dating forecast for: ${prompt}`
      }),
      signal
    });
    const json = await res.json();
    const text = json?.output_text ?? json?.choices?.[0]?.message?.content ?? "";
    return String(text || "✨ Forecast ready.");
  } catch {
    return "⚠️ Forecast service temporarily unavailable. Demo: Beach walk + gelato; laughter is easy; save the sunset selfie. ✨";
  }
}
