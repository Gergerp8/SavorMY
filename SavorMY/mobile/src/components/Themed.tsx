import React, { createContext, useContext, useMemo } from "react";
import { SafeAreaView, ScrollView, View, Text, ViewProps, TextProps } from "react-native";
import { useColorScheme } from "react-native";
import { useAppStore } from "../../store/appStore";
import { AppTheme, darkTheme, lightTheme } from "../lib/theme";

const ThemeCtx = createContext<AppTheme>(lightTheme);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const mode = useAppStore((s) => s.theme);
  const scheme = useColorScheme();

  const theme = useMemo(() => {
    if (mode === "light") return lightTheme;
    if (mode === "dark") return darkTheme;
    return scheme === "dark" ? darkTheme : lightTheme;
  }, [mode, scheme]);

  return <ThemeCtx.Provider value={theme}>{children}</ThemeCtx.Provider>;
}

export function useTheme() {
  return useContext(ThemeCtx);
}

export function Screen({ children }: { children: React.ReactNode }) {
  const t = useTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.bg }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>{children}</ScrollView>
    </SafeAreaView>
  );
}

export function Card({ children, style }: ViewProps & { children: React.ReactNode }) {
  const t = useTheme();
  return (
    <View
      style={[
        {
          backgroundColor: t.card,
          borderColor: t.border,
          borderWidth: 1,
          borderRadius: 16,
          padding: 14,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function H2({ children }: { children: React.ReactNode }) {
  const t = useTheme();
  return <Text style={{ color: t.text, fontSize: 18, fontWeight: "800" }}>{children}</Text>;
}

export function P(props: TextProps) {
  const t = useTheme();
  return <Text {...props} style={[{ color: t.text, fontSize: 14 }, props.style]} />;
}

export function Muted(props: TextProps) {
  const t = useTheme();
  return <Text {...props} style={[{ color: t.subtext, fontSize: 13 }, props.style]} />;
}
