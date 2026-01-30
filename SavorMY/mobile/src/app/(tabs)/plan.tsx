import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Screen, Card, H2 } from "../../components/Themed";
import { useSessionStore } from "../../store/sessionStore";
import { api } from "../../lib/api";

export default function PlanScreen() {
  const { profile_id } = useSessionStore();
  const [out, setOut] = useState<any>(null);
  const [err, setErr] = useState<string | null>(null);

  async function load() {
    setErr(null);
    setOut(null);
    try {
      const res = await api.agentPlan({
        profile_id,
        start_date: new Date().toISOString().slice(0, 10),
        days: 3,
      });
      setOut(res);
    } catch (e: any) {
      setErr(e?.message ?? "Not implemented yet (backend returned 404).");
    }
  }

  return (
    <Screen>
      <View style={{ gap: 12 }}>
        <Card>
          <H2>Meal Plan</H2>
          <Text style={{ opacity: 0.75 }}>
            When your backend adds /agent/plan, this screen will populate automatically.
          </Text>

          <Pressable
            onPress={load}
            style={{ marginTop: 12, backgroundColor: "black", padding: 12, borderRadius: 14, alignItems: "center" }}
          >
            <Text style={{ color: "white", fontWeight: "700" }}>Generate 3-day plan</Text>
          </Pressable>
        </Card>

        <Card>
          {err ? <Text style={{ color: "crimson" }}>{err}</Text> : null}
          {out ? <Text selectable>{JSON.stringify(out, null, 2)}</Text> : <Text style={{ opacity: 0.7 }}>No plan yet.</Text>}
        </Card>
      </View>
    </Screen>
  );
}
