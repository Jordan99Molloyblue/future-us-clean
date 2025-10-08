import React from "react";
import { View, Text, StyleSheet } from "react-native";
import GradientBackground from "../components/GradientBackground";
import AnimatedStars from "../components/AnimatedStars";
import Card from "../components/Card";
import GlowingButton from "../components/GlowingButton";
import { palette } from "../theme/palette";

export default function SettingsScreen() {
  return (
    <GradientBackground>
      <AnimatedStars />
      <View style={{ padding: 16, paddingTop: 70, gap: 14 }}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.sub}>Basic preferences</Text>

        <Card>
          <Text style={styles.label}>Notifications</Text>
          <Text style={styles.hint}>Coming soon.</Text>
        </Card>

        <Card>
          <Text style={styles.label}>Theme</Text>
          <Text style={styles.hint}>Auto (system) — change in a future pack.</Text>
        </Card>

        <GlowingButton title="Export App Logs" onPress={() => {}} />
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  title: { color: palette.text, fontSize: 28, fontWeight: "800" },
  sub: { color: palette.subtext, marginBottom: 6 },
  label: { color: palette.text, fontWeight: "700", marginBottom: 6 },
  hint: { color: palette.subtext }
});
