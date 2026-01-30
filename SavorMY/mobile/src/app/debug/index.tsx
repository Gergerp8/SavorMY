import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Screen, Card, H2 } from "../../components/Themed";
import { api } from "../../lib/api";

export default function DebugScreen() {
  const [out, setOut] = useState<any>(null);

  async function ping() {
    const res = await api.aiPing();
    setOut(res);
  }

  return (
    <Screen>
      <View style={{ gap: 12 }}>
        <Card>
          <H2>Debug</H2>
          <Pressable
            onPress={ping}
            style={{ marginTop: 12, backgroundColor: "black", padding: 12, borderRadius: 14, alignItems: "center" }}
          >
            <Text style={{ color: "white", fontWeight: "700" }}>Ping Backend</Text>
          </Pressable>
        </Card>

        <Card>
          <Text selectable>{out ? JSON.stringify(out, null, 2) : "No output yet."}</Text>
        </Card>
      </View>
    </Screen>
  );
}
