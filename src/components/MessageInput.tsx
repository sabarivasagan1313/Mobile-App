import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Message } from "@/types";
import { useAppTheme } from "@/theme/ThemeContext";
import { radii, typography } from "@/theme/theme";
import { MediaAttachment } from "@/types/task56";

interface Props {
  replyTo: Message | null;
  onDismissReply: () => void;
  onSend: (text: string) => void;
  onAttach?: () => void;
  onVoice?: () => void;
  selectedMedia?: MediaAttachment | null;
  onClearMedia?: () => void;
}

const MessageInput: React.FC<Props> = ({ replyTo, onDismissReply, onSend, onAttach, onVoice, selectedMedia, onClearMedia }) => {
  const { colors } = useAppTheme();
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText("");
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bgElevated }]}>
      {replyTo && (
        <View style={[styles.replyPreview, { backgroundColor: colors.glass }]}>
          <View
            style={[styles.replyBar, { backgroundColor: colors.primary }]}
          />
          <View style={{ flex: 1 }}>
            <Text style={[styles.replyName, { color: colors.primary }]}>
              {replyTo.isOutgoing ? "You" : replyTo.senderName}
            </Text>
            <Text
              style={[styles.replyText, { color: colors.textDim }]}
              numberOfLines={1}
            >
              {replyTo.type === "text"
                ? replyTo.text
                : replyTo.type === "image"
                  ? "📷 Photo"
                  : "🎤 Voice message"}
            </Text>
          </View>
          <Pressable onPress={onDismissReply} hitSlop={10}>
            <Ionicons name="close" size={18} color={colors.textDim} />
          </Pressable>
        </View>
      )}

      {selectedMedia && (
        <View style={[styles.replyPreview, { backgroundColor: colors.glass }]}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.replyName, { color: colors.primary }]}>Selected media</Text>
            <Text style={[styles.replyText, { color: colors.textDim }]} numberOfLines={1}>
              {selectedMedia.name ?? selectedMedia.kind}
            </Text>
          </View>
          <Pressable onPress={onClearMedia}><Ionicons name="close" size={18} color={colors.textDim}/></Pressable>
        </View>
      )}
      <View style={styles.row}>
        <View style={[styles.inputField, { backgroundColor: colors.glass }]}>
          <Pressable hitSlop={8}>
            <Ionicons name="happy-outline" size={22} color={colors.textDim} />
          </Pressable>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Message"
            placeholderTextColor={colors.textFaint}
            style={[styles.input, { color: colors.text }]}
            multiline
          />
          <Pressable hitSlop={8} onPress={onAttach}>
            <Ionicons
              name="attach"
              size={22}
              color={colors.textDim}
              style={{ transform: [{ rotate: "45deg" }] }}
            />
          </Pressable>
          <Pressable hitSlop={8} style={{ marginLeft: 10 }} onPress={onAttach}>
            <Ionicons name="camera-outline" size={22} color={colors.textDim} />
          </Pressable>
        </View>

        <Pressable
          style={[styles.sendBtn, { backgroundColor: colors.primary }]}
          onPress={text.trim() ? handleSend : onVoice}
        >
          <Ionicons
            name={text.trim() ? "send" : "mic"}
            size={19}
            color="#fff"
            style={text.trim() ? undefined : undefined}
          />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingTop: 6, paddingBottom: 8 },
  replyPreview: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 10,
    marginBottom: 6,
    borderRadius: radii.sm,
    padding: 8,
    overflow: "hidden",
  },
  replyBar: { width: 3, alignSelf: "stretch", borderRadius: 2, marginRight: 8 },
  replyName: { ...typography.tiny, fontWeight: "700" },
  replyText: { ...typography.caption, marginTop: 1 },
  row: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 8,
    gap: 8,
  },
  inputField: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: radii.xl,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  input: { flex: 1, ...typography.body, maxHeight: 100 },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default MessageInput;
