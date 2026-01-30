import React, { useMemo, useState } from "react";
import { View, Text, TextInput, Pressable, Alert, ScrollView } from "react-native";
import { useSessionStore } from "../../store/sessionStore";
import { api } from "../../lib/api";
import { Screen, Card, H2 } from "../../components/Themed";
import { ActionChips } from "../../components/ActionChips";
import { DebugBadge } from "../../components/DebugBadge";

type CoachOut = {
  reply: string;
  suggested_actions?: Array<{ type: string; label?: string; payload?: any }>;
  confidence?: "low" | "medium" | "high";
};

export default function CoachScreen() {
  const { profile_id } = useSessionStore();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [last, setLast] = useState<CoachOut | null>(null);
  const [rawErr, setRawErr] = useState<string | null>(null);

  const canSend = useMemo(() => message.trim().length > 0 && !loading, [message, loading]);

  async function send() {
    if (!profile_id) return Alert.alert("No session", "Please login again.");
    try {
      setLoading(true);
      setRawErr(null);
      const res = await api.agentCoach({
        profile_id,
        message: message.trim(),
        locale: "ms-MY",
        halal_default: true,
      });
      setLast(res);
      setMessage("");
    } catch (e: any) {
      const msg = e?.message ?? "Unknown error";
      setRawErr(msg);
      // Gemini overload happens sometimes; show a friendly message
      if (msg.includes("overloaded") || msg.includes("UNAVAILABLE") || msg.includes("503")) {
        Alert.alert("Model busy", "Gemini is overloaded. Try again in a minute.");
      } else {
        Alert.alert("Request failed", msg);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <View style={{ gap: 12, flex: 1 }}>
        <Card>
          <H2>Food Coach</H2>
          <Text style={{ opacity: 0.75, marginTop: 4 }}>
            Ask anything — calories, swaps, halal, budget, grocery list.
          </Text>

          <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
            <Pressable
              onPress={() => setMessage("I ate nasi lemak. Estimate calories and suggest a lighter dinner.")}
              style={{ borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 }}
            >
              <Text>Quick prompt</Text>
            </Pressable>
            <Pressable
              onPress={() => setMessage("Build a 3-day Malaysian meal plan under RM25/day.")}
              style={{ borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 }}
            >
              <Text>3-day plan</Text>
            </Pressable>
          </View>
        </Card>

        <Card style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={{ gap: 10 }}>
            {!last ? (
              <Text style={{ opacity: 0.7 }}>
                Send a message to start. If Gemini is overloaded, just retry.
              </Text>
            ) : (
              <>
                <Text style={{ fontSize: 16, fontWeight: "700" }}>Reply</Text>
                <Text style={{ fontSize: 15, lineHeight: 20 }}>{last.reply}</Text>

                <DebugBadge label={`confidence: ${last.confidence ?? "unknown"}`} />

                {last.suggested_actions?.length ? (
                  <>
                    <Text style={{ fontSize: 16, fontWeight: "700", marginTop: 8 }}>Actions</Text>
                    <ActionChips actions={last.suggested_actions} />
                  </>
                ) : null}
              </>
            )}

            {rawErr ? (
              <Text style={{ color: "crimson", marginTop: 8 }}>{rawErr}</Text>
            ) : null}
          </ScrollView>

          <View style={{ flexDirection: "row", gap: 10, marginTop: 10 }}>
            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="Type your message..."
              style={{
                flex: 1,
                borderWidth: 1,
                borderRadius: 12,
                paddingHorizontal: 12,
                paddingVertical: 10,
              }}
            />
            <Pressable
              onPress={send}
              disabled={!canSend}
              style={{
                backgroundColor: "black",
                paddingHorizontal: 14,
                borderRadius: 12,
                alignItems: "center",
                justifyContent: "center",
                opacity: canSend ? 1 : 0.5,
              }}
            >
              <Text style={{ color: "white", fontWeight: "700" }}>
                {loading ? "..." : "Send"}
              </Text>
            </Pressable>
          </View>
        </Card>
      </View>
    </Screen>
  );
}
