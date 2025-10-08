import React, { useState, useEffect } from "react";
import { View, Text, TextInput, FlatList, StyleSheet } from "react-native";
import GradientBackground from "../components/GradientBackground";
import AnimatedStars from "../components/AnimatedStars";
import GlowingButton from "../components/GlowingButton";
import { palette } from "../theme/palette";
import { useRoute } from "@react-navigation/native";

type Msg = { id: string; from: "you" | "lumi"; text: string };
type RouteParams = { initialText?: string };

export default function ChatScreen() {
  const route = useRoute<any>();
  const initialText: string | undefined = (route.params as RouteParams)?.initialText;

  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: "1", from: "lumi", text: "Hi! I’m Lumi. Ready to practice a first message?" }
  ]);

  useEffect(() => {
    if (initialText) {
      setMsgs((m) => [
        ...m,
        { id: String(Date.now()), from: "you", text: initialText },
        {
          id: String(Date.now() + 1),
          from: "lumi",
          text: "Great opener! Try a playful question or a tiny detail about the plan. 💫"
        }
      ]);
    }
  }, [initialText]);

  const send = () => {
    const t = text.trim();
    if (!t) return;
    const next: Msg[] = [
      ...msgs,
      { id: String(Date.now()), from: "you", text: t },
      { id: String(Date.now() + 1), from: "lumi", text: "Nice! Keep it warm and specific." }
    ];
    setMsgs(next);
    setText("");
  };

  return (
    <GradientBackground>
      <AnimatedStars />
      <View style={styles.wrap}>
        <FlatList
          data={msgs}
          keyExtractor={(m) => m.id}
          contentContainerStyle={{ padding: 16, paddingTop: 60, gap: 10 }}
          renderItem={({ item }) => (
            <View style={[styles.bubble, item.from === "you" ? styles.right : styles.left]}>
              <Text style={{ color: item.from === "you" ? "white" : palette.text }}>{item.text}</Text>
            </View>
          )}
        />
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Type a message…"
            placeholderTextColor="#8aa0bf"
            value={text}
            onChangeText={setText}
          />
          <GlowingButton title="Send" onPress={send} />
        </View>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  bubble: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    maxWidth: "80%"
  },
  left: {
    backgroundColor: "#0A0F1F",
    borderWidth: 1,
    borderColor: "#162436",
    alignSelf: "flex-start"
  },
  right: {
    backgroundColor: palette.pink,
    alignSelf: "flex-end"
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: "#111826",
    backgroundColor: "#0B0E1A"
  },
  input: {
    flex: 1,
    backgroundColor: "#0A0F1F",
    color: palette.text,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#162436"
  }
});
