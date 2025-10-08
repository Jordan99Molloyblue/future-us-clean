import React, { useEffect, useState } from "react";
import { View, Text, TextInput, StyleSheet, ActivityIndicator, FlatList } from "react-native";
import GradientBackground from "../components/GradientBackground";
import AnimatedStars from "../components/AnimatedStars";
import GlowingButton from "../components/GlowingButton";
import { palette } from "../theme/palette";
import { getForecastSummary } from "../lib/AIManager";
import { addHistory, listHistory, ForecastItem } from "../lib/history";

export default function ForecastScreen() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [history, setHistory] = useState<ForecastItem[]>([]);

  useEffect(() => {
    (async () => setHistory(await listHistory()))();
  }, []);

  const run = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setResult(null);
    const controller = new AbortController();
    try {
      const r = await getForecastSummary(topic, controller.signal);
      setResult(r);
      await addHistory({ topic, text: r });
      setHistory(await listHistory());
    } finally {
      setLoading(false);
    }
  };

  return (
    <GradientBackground>
      <AnimatedStars />
      <View style={styles.wrap}>
        <Text style={styles.title}>AI Forecast</Text>
        <TextInput
          placeholder="Describe the vibe or person..."
          placeholderTextColor="#8aa0bf"
          value={topic}
          onChangeText={setTopic}
          style={styles.input}
        />
        <GlowingButton title={loading ? "Working..." : "Generate"} onPress={run} style={{ alignSelf: "stretch" }} />
        <View style={{ height: 18 }} />
        {loading && <ActivityIndicator color={palette.pink} />}
        {result && (
          <View style={styles.card}>
            <Text style={styles.result}>{result}</Text>
          </View>
        )}

        <Text style={[styles.title, { marginTop: 24, fontSize: 22 }]}>History</Text>
        <FlatList
          data={history}
          keyExtractor={(x) => x.id}
          contentContainerStyle={{ gap: 10, paddingBottom: 30 }}
          renderItem={({ item }) => (
            <View style={styles.histCard}>
              <Text style={styles.histWhen}>{new Date(item.when).toLocaleString()}</Text>
              <Text style={styles.histTopic}>Topic: {item.topic}</Text>
              <Text style={styles.histText}>{item.text}</Text>
            </View>
          )}
        />
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, padding: 20, paddingTop: 70 },
  title: { color: palette.text, fontSize: 28, fontWeight: "800", marginBottom: 12 },
  input: {
    backgroundColor: "#0B0E1A",
    color: palette.text,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#1b2a3f",
    marginBottom: 14
  },
  card: {
    backgroundColor: "#0A0F1F",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#162436",
    padding: 14
  },
  result: { color: palette.text, fontSize: 16, lineHeight: 22 },
  histCard: {
    backgroundColor: "#0A0F1F",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#162436",
    padding: 12
  },
  histWhen: { color: "#7e93b4", fontSize: 12, marginBottom: 4 },
  histTopic: { color: palette.text, fontWeight: "700", marginBottom: 4 },
  histText: { color: palette.text }
});
