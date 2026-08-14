import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "@/theme/ThemeContext";

type Props = {
  visible: boolean;
  count: number;
  canDeleteForEveryone: boolean;
  onDeleteForMe: () => void;
  onDeleteForEveryone: () => void;
  onCancel: () => void;
};

export default function DeleteMessageDialog({
  visible,
  count,
  canDeleteForEveryone,
  onDeleteForMe,
  onDeleteForEveryone,
  onCancel,
}: Props) {
  const { colors, isDark } = useAppTheme();
  const title = count > 1 ? `Delete ${count} messages?` : "Delete message?";
  const body =
    count > 1
      ? "Choose whether to remove them only from your devices or from this conversation."
      : "Choose whether to remove it only from your devices or from this conversation.";

  const cardBg = isDark ? "#14302B" : "#FFFFFF";
  const titleColor = isDark ? "#F8FAFC" : "#101B18";
  const bodyColor = isDark ? "#9FB0AB" : "#5B6E68";
  const meBg = isDark ? "rgba(255,255,255,0.06)" : "#F4F7F5";
  const cancelColor = colors.primary;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={[styles.backdrop, { backgroundColor: colors.overlay }]}>
        <View style={[styles.card, { backgroundColor: cardBg }]}>
          <View style={styles.iconWrap}>
            <Ionicons name="trash-outline" size={26} color="#E57373" />
          </View>
          <Text style={[styles.title, { color: titleColor }]}>{title}</Text>
          <Text style={[styles.body, { color: bodyColor }]}>{body}</Text>

          {canDeleteForEveryone ? (
            <Pressable style={styles.everyoneBtn} onPress={onDeleteForEveryone}>
              <Text style={styles.everyoneText}>Delete for everyone</Text>
            </Pressable>
          ) : null}

          <Pressable style={[styles.meBtn, { backgroundColor: meBg }]} onPress={onDeleteForMe}>
            <Text style={styles.meText}>Delete for me</Text>
          </Pressable>

          <Pressable onPress={onCancel} style={styles.cancelBtn}>
            <Text style={[styles.cancelText, { color: cancelColor }]}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 28,
  },
  card: {
    width: "100%",
    maxWidth: 340,
    borderRadius: 28,
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 18,
    alignItems: "center",
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: "rgba(229,115,115,0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 10,
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
    marginBottom: 22,
    paddingHorizontal: 6,
  },
  everyoneBtn: {
    width: "100%",
    backgroundColor: "#E57373",
    borderRadius: 18,
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 10,
  },
  everyoneText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  meBtn: {
    width: "100%",
    borderRadius: 18,
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 6,
  },
  meText: { color: "#E57373", fontWeight: "800", fontSize: 16 },
  cancelBtn: { paddingVertical: 12, marginTop: 4 },
  cancelText: { fontWeight: "800", fontSize: 16 },
});
