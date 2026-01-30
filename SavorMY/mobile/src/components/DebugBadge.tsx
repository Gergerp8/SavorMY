import React from "react";
import { Text, View } from "react-native";

export function DebugBadge({ label }: { label: string }) {
  return (
    <View style={{ alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, borderWidth: 1 }}>
      <Text style={{ fontSize: 12, opacity: 0.75 }}>{label}</Text>
    </View>
  );
}
