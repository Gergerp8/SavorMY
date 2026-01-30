import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { theme } from "../lib/theme";

export function LogoHeader({ title }: { title?: string }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>SM</Text>
      </View>
      <Text style={styles.title}>{title ?? "SavorMY"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 14 },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center"
  },
  logoText: { color: "white", fontWeight: "800" },
  title: { color: theme.colors.text, fontSize: 20, fontWeight: "700" }
});
