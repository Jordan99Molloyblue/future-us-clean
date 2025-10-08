import React from "react";
import { View, Text, StyleSheet } from "react-native";
import GradientBackground from "../components/GradientBackground";
import AnimatedStars from "../components/AnimatedStars";
import GlowingButton from "../components/GlowingButton";
import LumiAvatar from "../components/LumiAvatar";
import { palette } from "../theme/palette";
import { useLumiMood } from "../context/LumiMoodProvider";

export default function HomeScreen() {
  const { mood, cycleMood } = useLumiMood();

  return (
    <GradientBackground>
      <AnimatedStars />
      <View style={styles.center}>
        <LumiAvatar mood={mood} size={120} />
        <Text style={styles.title}>Future Us</Text>
        <Text style={styles.subtitle}>Cosmic AI Dating — Expo</Text>
        <GlowingButton title="Start a Forecast" style={{ marginTop: 22 }} onPress={() => {}} />
        <GlowingButton title={`Mood: ${mood} — change`} style={{ marginTop: 12 }} onPress={cycleMood} />
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 20 },
  title: { color: palette.text, fontSize: 32, fontWeight: "800", marginTop: 16, letterSpacing: 0.5, textAlign: "center" },
  subtitle: { color: palette.subtext, marginTop: 6, fontSize: 16, textAlign: "center" }
});
