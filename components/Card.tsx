import React from "react";
import { View, ViewStyle, StyleSheet } from "react-native";

type Props = { children?: React.ReactNode; style?: ViewStyle | ViewStyle[] };

function CardBase({ children, style }: Props) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export default React.memo(CardBase);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0A0F1F",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#162436",
    padding: 14
  }
});
