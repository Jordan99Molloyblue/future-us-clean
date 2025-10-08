import React from "react";
import { View, StyleSheet } from "react-native";
import Svg, { Circle, Rect, Line } from "react-native-svg";
import { palette } from "../theme/palette";

type Props = { mood?: "neutral" | "romantic" | "excited" | "calm" | "curious"; size?: number };

export default function LumiAvatar({ mood = "neutral", size = 120 }: Props) {
  const glow =
    mood === "romantic" ? palette.pink :
    mood === "excited" ? palette.gold :
    mood === "calm" ? palette.cyan :
    mood === "curious" ? palette.blue : "#FFFFFF";

  return (
    <View style={[styles.wrap, { width: size, height: size, shadowColor: glow }]}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        {/* head */}
        <Rect x="20" y="25" width="60" height="50" rx="14" fill="#FFFFFF" opacity={0.96} />
        {/* eyes */}
        <Circle cx="40" cy="48" r="5" fill={glow} />
        <Circle cx="60" cy="48" r="5" fill={glow} />
        {/* smile */}
        <Line x1="38" y1="63" x2="62" y2="63" stroke={glow} strokeWidth="3" strokeLinecap="round" />
        {/* halo */}
        <Circle cx="50" cy="18" r="10" stroke={glow} strokeWidth="2" fill="none" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 24,
    shadowOpacity: 0.7,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 12
  }
});
