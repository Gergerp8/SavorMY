import React from "react";
import { View, Text, Pressable, FlatList, Alert } from "react-native";
import { Screen, Card, H2 } from "../../components/Themed";
import { GroceryRow } from "../../components/GroceryRow";
import { api } from "../../lib/api";

export default function GroceryScreen() {
  const [items, setItems] = React.useState([
    { name: "Ayam", qty: "1kg" },
    { name: "Beras", qty: "5kg" },
    { name: "Telur", qty: "10" },
  ]);

  async function cheapestBasket() {
    try {
      const res = await api.agentCheapestBasket({ items });
      Alert.alert("Cheapest basket", JSON.stringify(res, null, 2));
    } catch (e: any) {
      Alert.alert("Not ready yet", e?.message ?? "Backend endpoint not implemented.");
    }
  }

  return (
    <Screen>
      <View style={{ gap: 12 }}>
        <Card>
          <H2>Grocery</H2>
          <Text style={{ opacity: 0.75 }}>
            When backend adds /agent/cheapestBasket, we’ll compute cheapest basket.
          </Text>

          <Pressable
            onPress={cheapestBasket}
            style={{ marginTop: 12, backgroundColor: "black", padding: 12, borderRadius: 14, alignItems: "center" }}
          >
            <Text style={{ color: "white", fontWeight: "700" }}>Find cheapest basket</Text>
          </Pressable>
        </Card>

        <Card>
          <FlatList
            data={items}
            keyExtractor={(it, idx) => it.name + idx}
            renderItem={({ item }) => <GroceryRow item={item} />}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          />
        </Card>
      </View>
    </Screen>
  );
}
