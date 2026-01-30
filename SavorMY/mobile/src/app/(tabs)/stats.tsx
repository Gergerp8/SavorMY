import React from "react";
import { View, Text } from "react-native";
import { Screen, Card, H2 } from "../../components/Themed";
import { useSessionStore } from "../../store/sessionStore";

export default function StatsScreen() {
  const { profile_id, display_name } = useSessionStore();

  return (
    <Screen>
      <View style={{ gap: 12 }}>
        <Card>
          <H2>Stats</H2>
          <Text style={{ opacity: 0.75 }}>We’ll show nutrition + streaks once plan/log endpoints are live.</Text>
        </Card>

        <Card>
          <Text style={{ fontWeight: "700" }}>Session</Text>
          <Text>Name: {display_name ?? "-"}</Text>
          <Text>Profile ID: {profile_id ?? "-"}</Text>
        </Card>
      </View>
    </Screen>
  );
}
