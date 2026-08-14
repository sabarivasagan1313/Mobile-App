import React from "react";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { useAppTheme } from "@/theme/ThemeContext";

const TABS = ["All", "Messages", "Media", "Docs", "Links"] as const;

export default function SearchTabs({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const { colors } = useAppTheme();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {TABS.map((tab) => {
        const active = value.toLowerCase() === tab.toLowerCase();
        return (
          <Pressable
            key={tab}
            onPress={() => onChange(tab)}
            style={[styles.tab, active && { borderBottomColor: colors.primary }]}
          >
            <Text style={{ color: active ? colors.primary : colors.textDim, fontWeight: "700" }}>{tab}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: 8 },
  tab: { paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 2, borderBottomColor: "transparent" },
});
