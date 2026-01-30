import React from "react";
import { View, Text, Pressable } from "react-native";
import { Screen, Card, H2 } from "../../components/Themed";
import { useAppStore } from "../../store/appStore";
import { useSessionStore } from "../../store/sessionStore";
import { useRouter } from "expo-router";

export default function SettingsScreen() {
  const router = useRouter();
  const { theme, toggleTheme } = useAppStore();
  const logout = useSessionStore((s) => s.logout);

  return (
    <Screen>
      <View style={{ gap: 12 }}>
        <Card>
          <H2>Settings</H2>
          <Text style={{ opacity: 0.7 }}>Theme, locale, debug.</Text>

          <Pressable onPress={toggleTheme} style={{ marginTop: 12, borderWidth: 1, borderRadius: 14, padding: 12 }}>
            <Text style={{ fontWeight: "700" }}>Toggle theme (current: {theme})</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push("/debug")}
            style={{ marginTop: 10, borderWidth: 1, borderRadius: 14, padding: 12 }}
          >
            <Text style={{ fontWeight: "700" }}>Open Debug</Text>
          </Pressable>

          <Pressable
            onPress={() => {
              logout();
              router.replace("/(auth)/login");
            }}
            style={{ marginTop: 10, backgroundColor: "black", borderRadius: 14, padding: 12, alignItems: "center" }}
          >
            <Text style={{ color: "white", fontWeight: "700" }}>Logout</Text>
          </Pressable>
        </Card>
      </View>
    </Screen>
  );
}
