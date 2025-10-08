import React from "react";
import { View, Text, StyleSheet, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { palette } from "../theme/palette";

type Props = { score: number; style?: ViewStyle | ViewStyle[] };

export default function ChemistryChip({ score, style }: Props) {
  const label = `${Math.max(0, Math.min(100, Math.round(score)))}%`;
  return (
    <LinearGradient
      colors={[palette.pink, palette.blue]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.wrap, style]}
    >
      <Text style={styles.text}>Chemistry {label}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    alignSelf: "flex-start"
  },
  text: { color: "white", fontWeight: "700", fontSize: 12, letterSpacing: 0.3 }
});
