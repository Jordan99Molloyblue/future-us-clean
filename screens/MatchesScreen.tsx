import React, { useState } from "react";
import { View, Text, FlatList, StyleSheet, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import GradientBackground from "../components/GradientBackground";
import AnimatedStars from "../components/AnimatedStars";
import MatchCard from "../components/MatchCard";
import { addFavorite } from "../lib/favorites";
import { palette } from "../theme/palette";

type Match = { id: string; name: string; vibe: string; chemistry: number };

const SEED: Match[] = [
  { id: "1", name: "Ava",  vibe: "Coffee + sunset walk", chemistry: 86 },
  { id: "2", name: "Maya", vibe: "Arcade date champion", chemistry: 73 },
  { id: "3", name: "Zoe",  vibe: "Thai + trivia night", chemistry: 81 }
];

export default function MatchesScreen() {
  const [items] = useState<Match[]>(SEED);
  const nav = useNavigation<any>();

  const save = async (m: Match) => {
    await addFavorite({ id: m.id, name: m.name, subtitle: m.vibe });
    Alert.alert("Saved", `${m.name} added to Favorites`);
  };

  const openChat = (m: Match) => {
    nav.navigate("Chat", { initialText: `Hey ${m.name}! That ${m.vibe.toLowerCase()} sounds fun — when are you free?` });
  };

  return (
    <GradientBackground>
      <AnimatedStars />
      <FlatList
        data={items}
        keyExtractor={(x) => x.id}
        contentContainerStyle={{ padding: 16, paddingTop: 70, gap: 14 }}
        ListHeaderComponent={
          <View style={{ marginBottom: 6 }}>
            <Text style={styles.title}>Matches</Text>
            <Text style={styles.sub}>Your recent sparks & forecast vibes</Text>
          </View>
        }
        renderItem={({ item }) => (
          <MatchCard
            name={item.name}
            vibe={item.vibe}
            chemistry={item.chemistry}
            onOpenChat={() => openChat(item)}
            onSave={() => save(item)}
          />
        )}
      />
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  title: { color: palette.text, fontSize: 28, fontWeight: "800", marginBottom: 4 },
  sub: { color: palette.subtext }
});
