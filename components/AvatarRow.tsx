import React from "react";
import { View, Text, Image, StyleSheet, Pressable, ViewStyle } from "react-native";
import { palette } from "../theme/palette";

type Props = {
  name: string;
  subtitle?: string;
  image?: string; // uri
  onPress?: () => void;
  style?: ViewStyle | ViewStyle[];
};

function AvatarRowBase({ name, subtitle, image, onPress, style }: Props) {
  return (
    <Pressable style={[styles.row, style]} onPress={onPress}>
      {image ? (
        <Image source={{ uri: image }} style={styles.img} />
      ) : (
        <View style={[styles.img, styles.placeholder]} />
      )}
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{name}</Text>
        {!!subtitle && <Text style={styles.sub}>{subtitle}</Text>}
      </View>
    </Pressable>
  );
}

export default React.memo(AvatarRowBase);

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  img: { width: 48, height: 48, borderRadius: 12 },
  placeholder: { backgroundColor: "#203049", borderWidth: 1, borderColor: "#2a3b57" },
  title: { color: palette.text, fontWeight: "700", fontSize: 16 },
  sub: { color: palette.subtext, marginTop: 2, fontSize: 13 }
});
