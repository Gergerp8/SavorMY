import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { theme } from "../lib/theme";

export function MealCard(props: {
  title: string;
  subtitle?: string;
  meta?: string;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{props.title}</Text>
      {props.subtitle ? <Text style={styles.sub}>{props.subtitle}</Text> : null}
      {props.meta ? <Text style={styles.meta}>{props.meta}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    padding: theme.spacing(2),
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing(1.5)
  },
  title: { color: theme.colors.text, fontSize: 16, fontWeight: "700" },
  sub: { color: theme.colors.muted, marginTop: 6 },
  meta: { color: theme.colors.primary, marginTop: 8, fontWeight: "600" }
});
