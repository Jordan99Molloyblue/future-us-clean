import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import GradientBackground from "../components/GradientBackground";
import AnimatedStars from "../components/AnimatedStars";
import Card from "../components/Card";
import AvatarRow from "../components/AvatarRow";
import GlowingButton from "../components/GlowingButton";
import { listFavorites, Favorite } from "../lib/favorites";
import { clearDemoData } from "../lib/dev";
import { useToast } from "../context/ToastProvider";
import { palette } from "../theme/palette";

export default function MoreScreen() {
  const nav = useNavigation<any>();
  const [favPreview, setFavPreview] = useState<Favorite[]>([]);
  const toast = useToast();

  const refreshPreview = async () => {
    const all = await listFavorites();
    setFavPreview(all.slice(0, 3));
  };

  useEffect(() => {
    refreshPreview();
  }, []);

  const clearAll = async () => {
    await clearDemoData();
    await refreshPreview();
    toast.show("Demo data cleared");
  };

  return (
    <GradientBackground>
      <AnimatedStars />
      <View style={{ padding: 16, paddingTop: 70, gap: 14 }}>
        <Text style={styles.title}>More</Text>
        <Text style={styles.sub}>Shortcuts & settings</Text>

        <Card>
          <Text style={styles.section}>Favorites</Text>
          <View style={{ gap: 12 }}>
            {favPreview.length === 0 ? (
              <Text style={{ color: "#7e93b4" }}>No favorites yet.</Text>
            ) : (
              favPreview.map((f) => <AvatarRow key={f.id} name={f.name} subtitle={f.subtitle} />)
            )}
          </View>
          <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
            <GlowingButton title="View All Favorites" onPress={() => nav.navigate("Favorites")} />
            <GlowingButton title="Clear Demo Data" onPress={clearAll} />
          </View>
        </Card>

        <Card>
          <Text style={styles.section}>Quick Links</Text>
          <View style={{ gap: 10, marginTop: 8 }}>
            <GlowingButton title="Settings" onPress={() => nav.navigate("Settings")} />
            <GlowingButton title="Help & FAQ" onPress={() => nav.navigate("Help")} />
          </View>
        </Card>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  title: { color: palette.text, fontSize: 28, fontWeight: "800" },
  sub: { color: palette.subtext, marginBottom: 6 },
  section: { color: palette.text, fontWeight: "700", marginBottom: 8 }
});
