import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useAppTheme } from "@/theme/ThemeContext";
import { SearchResult } from "../types/search.types";

export default function MediaResult({
  item,
  onPress,
}: {
  item: SearchResult;
  onPress: () => void;
}) {
  const { colors } = useAppTheme();
  if (item.mediaUri) {
    return (
      <Pressable onPress={onPress} style={styles.cell}>
        <Image source={{ uri: item.mediaUri }} style={styles.image} />
      </Pressable>
    );
  }
  return (
    <Pressable onPress={onPress} style={[styles.row, { backgroundColor: colors.bgElevated }]}>
      <Text style={{ color: colors.text, fontWeight: "700" }}>{item.title}</Text>
      <Text style={{ color: colors.textDim }}>{item.kind}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cell: { width: 110, height: 110, margin: 4, borderRadius: 8, overflow: "hidden" },
  image: { width: "100%", height: "100%" },
  row: { padding: 12, borderRadius: 10, marginVertical: 4 },
});
