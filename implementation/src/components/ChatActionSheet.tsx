import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { SlideInDown, SlideOutDown } from "react-native-reanimated";
import { Chat } from "@/types";
import { useAppTheme } from "@/theme/ThemeContext";
import { radii, typography } from "@/theme/theme";

interface Props {
  chat: Chat | null;
  onClose: () => void;
  onPin: (id: string) => void;
  onMute: (id: string) => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
}

const ChatActionSheet: React.FC<Props> = ({
  chat,
  onClose,
  onPin,
  onMute,
  onArchive,
  onDelete,
}) => {
  const { colors } = useAppTheme();
  if (!chat) return null;

  const actions = [
    {
      key: "pin",
      label: chat.pinned ? "Unpin chat" : "Pin chat",
      icon: chat.pinned ? "pin" : "pin-outline",
      onPress: () => onPin(chat.id),
    },
    {
      key: "mute",
      label: chat.muted ? "Unmute notifications" : "Mute notifications",
      icon: chat.muted ? "volume-mute" : "volume-mute-outline",
      onPress: () => onMute(chat.id),
    },
    {
      key: "archive",
      label: "Archive chat",
      icon: "archive-outline" as const,
      onPress: () => onArchive(chat.id),
    },
    {
      key: "delete",
      label: "Delete chat",
      icon: "trash-outline" as const,
      danger: true,
      onPress: () => onDelete(chat.id),
    },
  ];

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Animated.View
          entering={SlideInDown.springify().damping(16)}
          exiting={SlideOutDown}
          style={[styles.sheet, { backgroundColor: colors.bgElevated }]}
        >
          <View style={[styles.handle, { backgroundColor: colors.divider }]} />
          <View style={styles.header}>
            <Text
              style={[styles.headerName, { color: colors.text }]}
              numberOfLines={1}
            >
              {chat.name}
            </Text>
          </View>
          {actions.map((a) => (
            <Pressable
              key={a.key}
              style={styles.row}
              onPress={() => {
                a.onPress();
                onClose();
              }}
            >
              <Ionicons
                name={a.icon as any}
                size={20}
                color={a.danger ? colors.danger : colors.text}
              />
              <Text
                style={[
                  styles.label,
                  { color: a.danger ? colors.danger : colors.text },
                ]}
              >
                {a.label}
              </Text>
            </Pressable>
          ))}
        </Animated.View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingTop: 10,
    paddingBottom: 30,
    paddingHorizontal: 8,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 10,
  },
  header: { paddingHorizontal: 16, paddingVertical: 8 },
  headerName: { ...typography.bodyMedium },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    paddingHorizontal: 16,
    gap: 16,
  },
  label: { ...typography.body },
});

export default ChatActionSheet;
