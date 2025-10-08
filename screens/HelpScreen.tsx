import React from "react";
import { View, Text, StyleSheet, Linking } from "react-native";
import GradientBackground from "../components/GradientBackground";
import AnimatedStars from "../components/AnimatedStars";
import Card from "../components/Card";
import GlowingButton from "../components/GlowingButton";
import { palette } from "../theme/palette";

export default function HelpScreen() {
  return (
    <GradientBackground>
      <AnimatedStars />
      <View style={{ padding: 16, paddingTop: 70, gap: 14 }}>
        <Text style={styles.title}>Help & FAQ</Text>
        <Text style={styles.sub}>Quick answers</Text>

        <Card>
          <Text style={styles.q}>How do forecasts work?</Text>
          <Text style={styles.a}>Describe the vibe or person; the app generates a playful plan.</Text>
        </Card>

        <Card>
          <Text style={styles.q}>Is my data private?</Text>
          <Text style={styles.a}>Locally stored demo; cloud sync will be opt-in later.</Text>
        </Card>

        <GlowingButton title="Contact Support" onPress={() => Linking.openURL("mailto:support@example.com")} />
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  title: { color: palette.text, fontSize: 28, fontWeight: "800" },
  sub: { color: palette.subtext, marginBottom: 6 },
  q: { color: palette.text, fontWeight: "700", marginBottom: 6 },
  a: { color: palette.subtext }
});
