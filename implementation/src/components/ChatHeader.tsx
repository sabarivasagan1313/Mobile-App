import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Chat } from "@/types";
import { useAppTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme/theme";

interface Props {
  chat: Chat;
  isTyping?: boolean;
  onAvatarPress?: () => void;
  onVideoPress?: () => void;
  onCallPress?: () => void;
}

const ChatHeader: React.FC<Props> = ({ chat, isTyping, onAvatarPress, onVideoPress, onCallPress }) => {
  const navigation = useNavigation();
  const { colors } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.headerBg }]}>
      <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
        <Ionicons name="arrow-back" size={24} color="#fff" />
      </Pressable>

      <Pressable style={styles.center} onPress={onAvatarPress}>
        <Image source={{ uri: chat.avatar }} style={styles.avatar} />
        <View style={{ flex: 1 }}>
          <View style={styles.nameRow}>
            <Text style={styles.name} numberOfLines={1}>
              {chat.name}
            </Text>
            {chat.verified && (
              <Ionicons
                name="checkmark-circle"
                size={13}
                color="#fff"
                style={{ marginLeft: 4 }}
              />
            )}
          </View>
          <Text style={styles.status}>
            {isTyping
              ? "typing..."
              : chat.online
                ? "online"
                : "last seen recently"}
          </Text>
        </View>
      </Pressable>

      <View style={styles.actions}>
        <Pressable hitSlop={8} style={styles.iconBtn}>
          <Ionicons name="videocam-outline" size={22} color="#fff" />
        </Pressable>
        <Pressable hitSlop={8} style={styles.iconBtn}>
          <Ionicons name="call-outline" size={20} color="#fff" />
        </Pressable>
        <Pressable hitSlop={8} style={styles.iconBtn}>
          <Ionicons name="ellipsis-vertical" size={19} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 10,
    gap: 6,
  },
  center: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 10,
    marginLeft: 2,
  },
  avatar: { width: 38, height: 38, borderRadius: 19 },
  nameRow: { flexDirection: "row", alignItems: "center" },
  name: { ...typography.bodyMedium, color: "#fff", fontSize: 16 },
  status: { ...typography.tiny, color: "rgba(255,255,255,0.75)", marginTop: 1 },
  actions: { flexDirection: "row", alignItems: "center" },
  iconBtn: { marginLeft: 16 },
});

export default ChatHeader;
