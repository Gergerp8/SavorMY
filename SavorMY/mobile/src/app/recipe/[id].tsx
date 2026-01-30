import React from "react";
import { Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Screen, Card, H2 } from "../../components/Themed";

export default function RecipeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Screen>
      <Card>
        <H2>Recipe</H2>
        <Text style={{ opacity: 0.7 }}>Recipe ID: {id}</Text>
        <Text style={{ marginTop: 10 }}>
          This screen is ready. When you store recipes in Supabase, we’ll load by ID here.
        </Text>
      </Card>
    </Screen>
  );
}
