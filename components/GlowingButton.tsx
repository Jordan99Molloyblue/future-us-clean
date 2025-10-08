import React from "react";
import { Pressable, Text, StyleSheet, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { palette } from "../theme/palette";

type Props = {
  title: string;
  onPress?: () => void;
  style?: ViewStyle | ViewStyle[];
};

function GlowingButtonBase({ title, onPress, style }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.btn, pressed && { opacity: 0.9 }, style]}>
      <LinearGradient
        colors={[palette.pink, palette.blue]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <Text style={styles.text}>{title}</Text>
      </LinearGradient>
    </Pressable>
  );
}

export default React.memo(GlowingButtonBase);

const styles = StyleSheet.create({
  btn: {
    borderRadius: 14,
    shadowColor: palette.pink,
    shadowOpacity: 0.6,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
    overflow: "hidden"
  },
  gradient: {
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center"
  },
  text: { color: "white", fontSize: 16, fontWeight: "700", letterSpacing: 0.4 }
});
