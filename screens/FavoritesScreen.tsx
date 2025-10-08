import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, Alert } from "react-native";
import GradientBackground from "../components/GradientBackground";
import AnimatedStars from "../components/AnimatedStars";
import Card from "../components/Card";
import AvatarRow from "../components/AvatarRow";
import GlowingButton from "../components/GlowingButton";
import { listFavorites, removeFavorite, clearFavorites, Favorite } from "../lib/favorites";
import { palette } from "../theme/palette";

export default function FavoritesScreen() {
  const [items, setItems] = useState<Favorite[]>([]);

  async function refresh() {
    setItems(await listFavorites());
  }

  useEffect(() => {
    const unsub = () => {};
    refresh();
    return unsub;
  }, []);

  const remove = async (id: string) => {
    await removeFavorite(id);
    await refresh();
  };

  const clearAll = async () => {
    await clearFavorites();
    await refresh();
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
            <Text style={styles.title}>Favorites</Text>
            <Text style={styles.sub}>Saved matches & vibes</Text>
            {items.length > 0 && (
              <GlowingButton title="Clear All" onPress={() => Alert.alert("Clear all?", "", [
                { text: "Cancel", style: "cancel" },
                { text: "Clear", style: "destructive", onPress: clearAll }
              ])} style={{ marginTop: 10, alignSelf: "flex-start" }} />
            )}
          </View>
        }
        renderItem={({ item }) => (
          <Card>
            <AvatarRow name={item.name} subtitle={item.subtitle} />
            <GlowingButton title="Remove" onPress={() => remove(item.id)} style={{ marginTop: 12 }} />
          </Card>
        )}
        ListEmptyComponent={
          <Text style={{ color: "#7e93b4", marginTop: 20 }}>
            No favorites yet. Save some from the Matches tab.
          </Text>
        }
      />
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  title: { color: palette.text, fontSize: 28, fontWeight: "800" },
  sub: { color: palette.subtext }
});
