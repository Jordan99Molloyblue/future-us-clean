import React, { useEffect, useState } from "react";
import { View, Text, TextInput, StyleSheet, Switch, Alert } from "react-native";
import GradientBackground from "../components/GradientBackground";
import AnimatedStars from "../components/AnimatedStars";
import Card from "../components/Card";
import GlowingButton from "../components/GlowingButton";
import LumiAvatar from "../components/LumiAvatar";
import { palette } from "../theme/palette";
import { useLumiMood } from "../context/LumiMoodProvider";
import { loadProfile, saveProfile } from "../lib/profile";

export default function ProfileScreen() {
  const { mood, setMood } = useLumiMood();
  const [name, setName] = useState("Jordan");
  const [bio, setBio] = useState("Optimistic explorer. Coffee + beach sunsets.");
  const [privateMode, setPrivateMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const p = await loadProfile();
      setName(p.name);
      setBio(p.bio);
      setPrivateMode(p.privateMode);
      setLoading(false);
    })();
  }, []);

  const onSave = async () => {
    await saveProfile({ name, bio, privateMode });
    Alert.alert("Saved", "Your profile has been updated.");
  };

  return (
    <GradientBackground>
      <AnimatedStars />
      <View style={{ padding: 16, paddingTop: 70, gap: 14 }}>
        <View style={styles.header}>
          <LumiAvatar mood={mood} size={96} />
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Profile</Text>
            <Text style={styles.sub}>{loading ? "Loading…" : "Tune your vibe & details"}</Text>
          </View>
        </View>

        <Card>
          <Text style={styles.label}>Display name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor="#8aa0bf"
            style={styles.input}
          />
          <Text style={[styles.label, { marginTop: 12 }]}>Bio</Text>
          <TextInput
            value={bio}
            onChangeText={setBio}
            placeholder="A line about you…"
            placeholderTextColor="#8aa0bf"
            multiline
            style={[styles.input, { height: 90, textAlignVertical: "top" }]}
          />
          <GlowingButton title="Save Profile" style={{ marginTop: 14 }} onPress={onSave} />
        </Card>

        <Card>
          <Text style={styles.label}>Mood</Text>
          <View style={styles.moodRow}>
            {(["neutral", "romantic", "excited", "calm", "curious"] as const).map((m) => (
              <GlowingButton
                key={m}
                title={m}
                onPress={() => setMood(m)}
                style={[
                  styles.moodBtn,
                  m === mood && { shadowOpacity: 0.9, transform: [{ scale: 1.02 }] as any }
                ]}
              />
            ))}
          </View>
        </Card>

        <Card>
          <View style={styles.rowBetween}>
            <Text style={styles.label}>Private Mode</Text>
            <Switch
              value={privateMode}
              onValueChange={async (v) => {
                setPrivateMode(v);
                await saveProfile({ name, bio, privateMode: v });
              }}
            />
          </View>
          <Text style={{ color: palette.subtext, marginTop: 6 }}>
            Hide your profile from discovery while you explore features.
          </Text>
        </Card>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 14 },
  title: { color: palette.text, fontSize: 28, fontWeight: "800" },
  sub: { color: palette.subtext },
  label: { color: palette.text, fontWeight: "700", marginBottom: 6 },
  input: {
    backgroundColor: "#0B0E1A",
    color: palette.text,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#1b2a3f"
  },
  moodRow: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 8 },
  moodBtn: { paddingHorizontal: 14, paddingVertical: 10 },
  rowBetween: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" }
});
