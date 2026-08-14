import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppTheme } from "@/theme/ThemeContext";

type Props = {
  count: number;
  onCopy?: () => void;
  onStar?: () => void;
  onDelete?: () => void;
  onForward?: () => void;
  onClear?: () => void;
};

export default function SelectedMessageBar({
  count,
  onCopy,
  onStar,
  onDelete,
  onForward,
  onClear,
}: Props) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.bar, { backgroundColor: colors.bgElevated }]}>
      <Text style={{ color: colors.text, fontWeight: "800" }}>{count}</Text>
      <Pressable onPress={onCopy}><Text style={styles.action}>Copy</Text></Pressable>
      <Pressable onPress={onStar}><Text style={styles.action}>Star</Text></Pressable>
      <Pressable onPress={onForward}><Text style={styles.action}>Forward</Text></Pressable>
      <Pressable onPress={onDelete}><Text style={[styles.action, { color: "#E5484D" }]}>Delete</Text></Pressable>
      <Pressable onPress={onClear}><Text style={[styles.action, { color: colors.textDim }]}>Clear</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 12, paddingVertical: 10 },
  action: { fontWeight: "700", color: "#00A884" },
});
