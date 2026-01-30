import React, { useState } from "react";
import { View, Text, TextInput, Pressable, FlatList } from "react-native";
import { Screen, Card, H2 } from "../../components/Themed";
import { PantryItemRow } from "../../components/PantryItemRow";

export default function PantryScreen() {
  const [items, setItems] = useState<Array<{ name: string; qty: string }>>([
    { name: "Beras", qty: "5kg" },
    { name: "Telur", qty: "10" },
  ]);
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");

  function add() {
    if (!name.trim()) return;
    setItems((prev) => [{ name: name.trim(), qty: qty.trim() || "1" }, ...prev]);
    setName("");
    setQty("");
  }

  return (
    <Screen>
      <View style={{ gap: 12 }}>
        <Card>
          <H2>Pantry</H2>
          <Text style={{ opacity: 0.75 }}>Track what you already have (offline for now).</Text>

          <View style={{ flexDirection: "row", gap: 10, marginTop: 10 }}>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Item (e.g. ayam)"
              style={{ flex: 1, borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 }}
            />
            <TextInput
              value={qty}
              onChangeText={setQty}
              placeholder="Qty"
              style={{ width: 90, borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 }}
            />
            <Pressable onPress={add} style={{ backgroundColor: "black", borderRadius: 12, paddingHorizontal: 14, justifyContent: "center" }}>
              <Text style={{ color: "white", fontWeight: "700" }}>Add</Text>
            </Pressable>
          </View>
        </Card>

        <Card>
          <FlatList
            data={items}
            keyExtractor={(it, idx) => it.name + idx}
            renderItem={({ item }) => <PantryItemRow item={item} />}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          />
        </Card>
      </View>
    </Screen>
  );
}
