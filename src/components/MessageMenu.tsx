import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { SlideInDown, SlideOutDown } from "react-native-reanimated";
import * as Clipboard from "expo-clipboard";
import { Message } from "@/types";
import { useAppTheme } from "@/theme/ThemeContext";
import { radii, typography } from "@/theme/theme";

interface Props {
  message: Message | null;
  onClose: () => void;
  onReply: (m: Message) => void;
  onStar: (m: Message) => void;
  onDelete: (m: Message) => void;
  onSelect: (m: Message) => void;
}

const MessageMenu: React.FC<Props> = ({
  message,
  onClose,
  onReply,
  onStar,
  onDelete,
  onSelect,
}) => {
  const { colors } = useAppTheme();
  if (!message) return null;

  const actions = [
    {
      key: "reply",
      label: "Reply",
      icon: "arrow-undo-outline" as const,
      onPress: () => onReply(message),
    },
    {
      key: "forward",
      label: "Forward",
      icon: "arrow-redo-outline" as const,
      onPress: () => onClose(),
    },
    ...(message.type === "text"
      ? [
          {
            key: "copy",
            label: "Copy",
            icon: "copy-outline" as const,
            onPress: async () => {
              await Clipboard.setStringAsync(message.text ?? "");
              onClose();
            },
          },
        ]
      : []),
    {
      key: "star",
      label: message.starred ? "Remove star" : "Star",
      icon: (message.starred
        ? "star"
        : "star-outline") as keyof typeof Ionicons.glyphMap,
      onPress: () => onStar(message),
    },
    {
      key: "select",
      label: "Select",
      icon: "checkmark-circle-outline" as const,
      onPress: () => onSelect(message),
    },
    {
      key: "delete",
      label: "Delete",
      icon: "trash-outline" as const,
      danger: true,
      onPress: () => onDelete(message),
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
          {actions.map((a) => (
            <Pressable
              key={a.key}
              style={styles.row}
              onPress={() => {
                a.onPress();
                if (a.key !== "copy") onClose();
              }}
            >
              <Ionicons
                name={a.icon}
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
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    paddingHorizontal: 16,
    gap: 16,
  },
  label: { ...typography.body },
});

export default MessageMenu;
