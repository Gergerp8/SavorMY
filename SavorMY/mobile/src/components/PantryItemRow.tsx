import React from "react";
import { View, Text } from "react-native";

export function PantryItemRow({ item }: { item: { name: string; qty: string } }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
      <Text style={{ fontWeight: "700" }}>{item.name}</Text>
      <Text style={{ opacity: 0.7 }}>{item.qty}</Text>
    </View>
  );
}
