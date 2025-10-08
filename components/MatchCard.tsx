import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Card from "./Card";
import AvatarRow from "./AvatarRow";
import ChemistryChip from "./ChemistryChip";
import GlowingButton from "./GlowingButton";
import { palette } from "../theme/palette";

type Props = {
  name: string;
  vibe: string;
  chemistry: number; // 0..100
  onOpenChat?: () => void;
  onSave?: () => void;
};

export default function MatchCard({ name, vibe, chemistry, onOpenChat, onSave }: Props) {
  return (
    <Card>
      <View style={{ gap: 10 }}>
        <AvatarRow name={name} subtitle={vibe} />
        <ChemistryChip score={chemistry} />
        <Text style={styles.hint}>Forecast vibe: {vibe}</Text>
        <View style={styles.row}>
          <GlowingButton title="Open Chat" onPress={onOpenChat} />
          <GlowingButton title="Save" onPress={onSave} />
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 10, marginTop: 6 },
  hint: { color: palette.subtext, marginTop: 2 }
});
