import React, { useRef, useState } from "react";
import { View, Text, Pressable, Alert } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system";
import { Screen, Card, H2 } from "../../components/Themed";
import { api } from "../../lib/api";
import { useSessionStore } from "../../store/sessionStore";

export default function CameraMode() {
  const { mode } = useLocalSearchParams<{ mode: string }>();
  const router = useRouter();
  const { profile_id } = useSessionStore();

  const camRef = useRef<CameraView>(null);
  const [perm, requestPerm] = useCameraPermissions();
  const [busy, setBusy] = useState(false);

  async function pick() {
    const res = await ImagePicker.launchImageLibraryAsync({ quality: 0.7, base64: false });
    if (res.canceled) return;
    await handleImageUri(res.assets[0].uri);
  }

  async function snap() {
    if (!camRef.current) return;
    const photo = await camRef.current.takePictureAsync({ quality: 0.7 });
    await handleImageUri(photo.uri);
  }

  async function handleImageUri(uri: string) {
    if (!profile_id) return Alert.alert("No session", "Login first.");
    try {
      setBusy(true);
      // Read as base64 (simple demo). Later you can upload to /storage.
      const b64 = await FileSystem.readAsStringAsync(uri, { encoding: "base64" });


      // Send to coach as “agent brain” (works even before vision endpoints exist)
      const msg =
        mode === "receipt"
          ? "Analyze this receipt image. Extract items + prices. Then suggest cheapest basket improvements."
          : "Analyze this meal photo. Guess what it is, estimate calories/macros, and suggest a healthier swap.";

      const out = await api.agentCoach({
        profile_id,
        locale: "ms-MY",
        halal_default: true,
        message: `${msg}\n\n(IMAGE_BASE64:${b64.slice(0, 200)}...truncated)`,
      });

      Alert.alert("AI Result", out.reply.slice(0, 250) + (out.reply.length > 250 ? "..." : ""));
      router.back();
    } catch (e: any) {
      Alert.alert("Failed", e?.message ?? "Unknown error");
    } finally {
      setBusy(false);
    }
  }

  if (!perm?.granted) {
    return (
      <Screen>
        <Card>
          <H2>Camera Permission</H2>
          <Text style={{ opacity: 0.7, marginTop: 6 }}>
            We need camera access to scan meals/receipts.
          </Text>
          <Pressable
            onPress={requestPerm}
            style={{ marginTop: 12, backgroundColor: "black", padding: 12, borderRadius: 14, alignItems: "center" }}
          >
            <Text style={{ color: "white", fontWeight: "700" }}>Allow Camera</Text>
          </Pressable>
        </Card>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={{ gap: 12, flex: 1 }}>
        <Card>
          <H2>Camera: {mode}</H2>
          <Text style={{ opacity: 0.7 }}>Snap a photo or pick from gallery.</Text>
        </Card>

        <View style={{ flex: 1, borderRadius: 18, overflow: "hidden" }}>
          <CameraView ref={camRef} style={{ flex: 1 }} facing="back" />
        </View>

        <View style={{ flexDirection: "row", gap: 10 }}>
          <Pressable
            onPress={pick}
            disabled={busy}
            style={{ flex: 1, borderWidth: 1, borderRadius: 14, padding: 12, alignItems: "center", opacity: busy ? 0.6 : 1 }}
          >
            <Text style={{ fontWeight: "700" }}>Gallery</Text>
          </Pressable>
          <Pressable
            onPress={snap}
            disabled={busy}
            style={{ flex: 1, backgroundColor: "black", borderRadius: 14, padding: 12, alignItems: "center", opacity: busy ? 0.6 : 1 }}
          >
            <Text style={{ color: "white", fontWeight: "700" }}>Snap</Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}
