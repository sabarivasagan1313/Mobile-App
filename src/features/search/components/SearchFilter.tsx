import React from "react";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { useAppTheme } from "@/theme/ThemeContext";
import { SearchFilter as Filter } from "../types/search.types";

const FILTERS: Filter[] = [
  "all", "messages", "contacts", "groups", "channels",
  "photos", "videos", "documents", "links", "audio",
];

export default function SearchFilterBar({
  value,
  onChange,
}: {
  value: Filter;
  onChange: (f: Filter) => void;
}) {
  const { colors } = useAppTheme();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {FILTERS.map((f) => {
        const active = value === f;
        return (
          <Pressable
            key={f}
            onPress={() => onChange(f)}
            style={[styles.pill, { backgroundColor: active ? colors.primary : colors.bgElevated }]}
          >
            <Text style={{ color: active ? "#fff" : colors.textDim, fontWeight: "700", fontSize: 12 }}>
              {f}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: 12, gap: 8, paddingBottom: 4 },
  pill: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 18 },
});
