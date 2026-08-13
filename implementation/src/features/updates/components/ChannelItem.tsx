import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Channel } from "../types/updates.types";
import { useAppTheme } from "@/theme/ThemeContext";
import { formatUpdateTime } from "../utils/updateFormatters";

type Props = {
  channel?: Channel;
  item?: Channel;
  onPress: () => void;
};

export default React.memo(function ChannelItem({ channel, item, onPress }: Props) {
  const data = channel || item;
  const { colors } = useAppTheme();
  if (!data) return null;
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <Image source={{ uri: data.avatar }} style={styles.avatar} />
      <View style={styles.content}>
        <View style={styles.nameRow}>
          <Text numberOfLines={1} style={[styles.name, { color: colors.text }]}>
            {data.name}
          </Text>
          {data.verified ? (
            <Ionicons name="checkmark-circle" size={16} color={colors.primary} style={{ marginLeft: 4 }} />
          ) : null}
          {data.latestUpdateAt ? (
            <Text style={[styles.time, { color: colors.textFaint }]}>
              {formatUpdateTime(data.latestUpdateAt)}
            </Text>
          ) : null}
        </View>
        <Text numberOfLines={1} style={{ color: colors.textDim }}>
          {data.latestUpdate || data.description}
        </Text>
      </View>
      {data.unreadCount > 0 ? (
        <View style={[styles.badge, { backgroundColor: colors.primary }]}>
          <Text style={styles.badgeText}>{data.unreadCount > 99 ? "99+" : data.unreadCount}</Text>
        </View>
      ) : null}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12 },
  avatar: { width: 52, height: 52, borderRadius: 26 },
  content: { flex: 1, marginLeft: 12 },
  nameRow: { flexDirection: "row", alignItems: "center", marginBottom: 3 },
  name: { fontSize: 16, fontWeight: "700", flexShrink: 1 },
  time: { marginLeft: "auto", fontSize: 11 },
  badge: { minWidth: 22, height: 22, borderRadius: 11, alignItems: "center", justifyContent: "center", paddingHorizontal: 6 },
  badgeText: { color: "#fff", fontSize: 11, fontWeight: "800" },
});
