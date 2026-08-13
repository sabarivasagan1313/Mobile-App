import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BroadcastList } from "../types/updates.types";
import { useAppTheme } from "@/theme/ThemeContext";

type Props = {
  item: BroadcastList;
  onPress?: () => void;
  onDelete?: () => void;
};

export default function BroadcastItem({ item, onPress, onDelete }: Props) {
  const { colors } = useAppTheme();
  return (
    <Pressable onPress={onPress} onLongPress={onDelete} style={styles.row}>
      <View style={[styles.icon, { backgroundColor: colors.primary }]}>
        <Text style={styles.iconText}>📣</Text>
      </View>
      <View style={styles.content}>
        <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
        <Text style={[styles.meta, { color: colors.textDim }]}>
          {item.contactIds.length} recipients
          {item.lastMessage ? ` · ${item.lastMessage}` : ""}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12 },
  icon: { width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" },
  iconText: { fontSize: 20 },
  content: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: "700" },
  meta: { marginTop: 2, fontSize: 13 },
});
