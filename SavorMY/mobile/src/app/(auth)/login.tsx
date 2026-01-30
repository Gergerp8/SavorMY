import React, { useState } from "react";
import { View, Text, Pressable, TextInput, Alert } from "react-native";
import { useRouter } from "expo-router";
import { api } from "../../lib/api";
import { useSessionStore } from "../../store/sessionStore";
import { t } from "../../lib/i18n";
import { Screen, Card, H1 } from "../../components/Themed";

export default function LoginScreen() {
  const router = useRouter();
  const setDemoSession = useSessionStore((s) => s.setDemoSession);

  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");

  async function onDemoLogin() {
    try {
      setLoading(true);
      const res = await api.demoSession();
      setDemoSession(res.demo_token, res.profile_id, name.trim() || "Demo User");
      router.replace("/(tabs)/coach");
    } catch (e: any) {
      Alert.alert("Login failed", e?.message ?? "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <View style={{ gap: 14 }}>
        <H1>{t("login.title")}</H1>

        <Card>
          <Text style={{ fontSize: 14, opacity: 0.8 }}>{t("login.subtitle")}</Text>

          <Text style={{ marginTop: 12, fontSize: 12, opacity: 0.7 }}>
            {t("login.nameLabel")}
          </Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder={t("login.namePlaceholder")}
            style={{
              marginTop: 6,
              borderWidth: 1,
              borderRadius: 12,
              paddingHorizontal: 12,
              paddingVertical: 10,
            }}
          />

          <Pressable
            onPress={onDemoLogin}
            disabled={loading}
            style={{
              marginTop: 14,
              backgroundColor: "black",
              paddingVertical: 12,
              borderRadius: 14,
              alignItems: "center",
              opacity: loading ? 0.6 : 1,
            }}
          >
            <Text style={{ color: "white", fontWeight: "700" }}>
              {loading ? t("common.loading") : t("login.demoButton")}
            </Text>
          </Pressable>
        </Card>

        <Text style={{ fontSize: 12, opacity: 0.6 }}>
          {t("login.note")}
        </Text>
      </View>
    </Screen>
  );
}
