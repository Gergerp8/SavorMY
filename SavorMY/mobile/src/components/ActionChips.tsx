import React from "react";
import { View, Text, Pressable, Alert } from "react-native";

export function ActionChips({
  actions,
}: {
  actions: Array<{ type: string; label?: string; payload?: any }>;
}) {
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {actions.map((a, idx) => (
        <Pressable
          key={idx}
          onPress={() => Alert.alert("Action", JSON.stringify(a, null, 2))}
          style={{ borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 }}
        >
          <Text style={{ fontWeight: "700" }}>{a.label ?? a.type}</Text>
        </Pressable>
      ))}
    </View>
  );
}
