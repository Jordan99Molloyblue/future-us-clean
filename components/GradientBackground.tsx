import React from "react";
import { StyleSheet, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { gradients } from "../theme/palette";

type Props = {
  children?: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  colors?: string[];
};

export default function GradientBackground({ children, style, colors }: Props) {
  return (
    <LinearGradient colors={colors ?? gradients.cosmic} style={StyleSheet.compose(styles.fill, style)}>
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 }
});
