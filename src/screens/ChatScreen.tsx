import React, { useEffect, useMemo, useRef, useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStackParamList, Message } from "@/types";
import { chats } from "@/data/chats";
import { useAppTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme/theme";
import { useMessages } from "@/hooks/useMessages";
import { formatDayLabel } from "@/utils/formatters";
import ChatHeader from "@/components/ChatHeader";
import MessageBubble from "@/components/MessageBubble";
import MessageInput from "@/components/MessageInput";
import DateSeparator from "@/components/DateSeparator";
import MessageMenu from "@/components/MessageMenu";
import TypingIndicator from "@/components/TypingIndicator";
import MediaComposer from "@/components/MediaComposer";
import MediaMessage from "@/components/MediaMessage";
import FileMessage from "@/components/FileMessage";
import VoiceMessage from "@/components/VoiceMessage";
import ReactionBar from "@/components/ReactionBar";
import DeleteMessageDialog from "@/components/DeleteMessageDialog";
import { MediaAttachment } from "@/types/task56";

type Props = NativeStackScreenProps<RootStackParamList, "Chat">;

interface ListItem {
  key: string;
  type: "message" | "day";
  message?: Message;
  label?: string;
}

const ChatScreen: React.FC<Props> = ({ route, navigation }) => {
  const { chatId, messageId: highlightMsgId } = route.params;
  const [highlightId, setHighlightId] = useState<string | undefined>(highlightMsgId);

  useEffect(() => {
    if (!highlightMsgId) return;
    setHighlightId(highlightMsgId);
    const tmr = setTimeout(() => setHighlightId(undefined), 2500);
    return () => clearTimeout(tmr);
  }, [highlightMsgId]);

  const { colors } = useAppTheme();
  const chat = chats.find((c) => c.id === chatId);
  const {
    messages,
    isTyping,
    selectionMode,
    selectedIds,
    sendMessage,
    sendMedia,
    toggleReaction,
    toggleStar,
    deleteMessage,
    deleteSelected,
    toggleSelect,
    enterSelection,
    exitSelection,
  } = useMessages(chatId);

  const [replyTo, setReplyTo] = useState<Message | null>(null);
  const [menuMessage, setMenuMessage] = useState<Message | null>(null);
  const [showScrollToBottom, setShowScrollToBottom] = useState(false);
  const [composerVisible, setComposerVisible] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<MediaAttachment | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [pendingDeleteIds, setPendingDeleteIds] = useState<string[]>([]);

  const listRef = useRef<FlatList<ListItem>>(null);

  const getMessageById = (id: string) => messages.find((m) => m.id === id);

  const listData: ListItem[] = useMemo(() => {
    const items: ListItem[] = [];
    let lastDay = "";
    messages.forEach((m) => {
      const day = formatDayLabel(m.timestamp);
      if (day !== lastDay) {
        items.push({ key: `day-${day}-${m.id}`, type: "day", label: day });
        lastDay = day;
      }
      items.push({ key: m.id, type: "message", message: m });
    });
    return items;
  }, [messages]);

  const jumpToMessage = (id: string) => {
    const index = listData.findIndex((i) => i.message?.id === id);
    if (index >= 0)
      listRef.current?.scrollToIndex({
        index,
        animated: true,
        viewPosition: 0.4,
      });
  };

  const handleSend = (text: string) => {
    sendMessage(text, replyTo?.id ?? null);
    setReplyTo(null);
    requestAnimationFrame(() =>
      listRef.current?.scrollToEnd({ animated: true }),
    );
  };

  const handleMedia = (attachment: MediaAttachment) => {
    setSelectedMedia(attachment);
    sendMedia(attachment, replyTo?.id ?? null);
    setReplyTo(null);
    setSelectedMedia(null);
    requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: true }));
  };

  if (!chat) return null;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={["top"]}
    >
      {selectionMode ? (
        <View
          style={[
            styles.selectionHeader,
            { backgroundColor: colors.bgElevated },
          ]}
        >
          <Pressable onPress={exitSelection} hitSlop={10}>
            <Ionicons name="close" size={22} color={colors.text} />
          </Pressable>
          <Text style={[styles.selectionCount, { color: colors.text }]}>
            {selectedIds.size} selected
          </Text>
          <View style={{ width: 22 }} />
        </View>
      ) : (
        <ChatHeader chat={chat} isTyping={isTyping}
          onAvatarPress={() => navigation.navigate("ChatInfo", {chatId})}
          onVideoPress={() => navigation.navigate("Call", {contactId:chat.id, contactName:chat.name, contactAvatar:chat.avatar, kind:"video"})}
          onCallPress={() => navigation.navigate("Call", {contactId:chat.id, contactName:chat.name, contactAvatar:chat.avatar, kind:"voice"})}
        />
      )}

      {!selectionMode && <View style={styles.featureBar}>
        <Pressable onPress={() => navigation.navigate("ChatSearch",{chatId})}><Text style={styles.featureText}>Search</Text></Pressable>
        <Pressable onPress={() => navigation.navigate("StarredMessages")}><Text style={styles.featureText}>★ Starred</Text></Pressable>
        <Pressable onPress={() => setMenuMessage(messages[messages.length-1] ?? null)}><Text style={styles.featureText}>Actions</Text></Pressable>
      </View>}
      <View style={[styles.wallpaper, { backgroundColor: colors.bg }]}>
        <FlatList
          ref={listRef}
          data={listData}
          keyExtractor={(item) => item.key}
          contentContainerStyle={styles.listContent}
          onScrollToIndexFailed={() => {}}
          onScroll={(e) =>
            setShowScrollToBottom(e.nativeEvent.contentOffset.y > 400)
          }
          scrollEventThrottle={100}
          ListFooterComponent={isTyping ? <TypingIndicator /> : null}
          renderItem={({ item }) => {
            if (item.type === "day")
              return <DateSeparator label={item.label!} />;
            const m = item.message!;
            const quoted = m.replyToId
              ? getMessageById(m.replyToId)
              : undefined;
            return (
              <View>
                <MessageBubble
                  message={m}
                  quotedMessage={quoted}
                  isSelected={selectedIds.has(m.id)}
                  selectionMode={selectionMode}
                  onReply={(msg) => setReplyTo(msg)}
                  onLongPress={(msg) =>
                    selectionMode ? enterSelection(msg.id) : setMenuMessage(msg)
                  }
                  onToggleSelect={toggleSelect}
                  onJumpToReply={jumpToMessage}
                />
                {m.type === "image" || m.type === "video" ? <MediaMessage uri={m.mediaUri ?? m.imageUri ?? ""} kind={m.type} progress={m.uploadProgress ?? 1} onPress={() => navigation.navigate("MediaViewer", {uri:m.mediaUri ?? m.imageUri ?? "", kind:m.type})} /> : null}
                {m.type === "document" ? <FileMessage name={m.fileName ?? "Document"} size={m.fileSize} /> : null}
                {m.type === "audio" || m.type === "voice" ? <VoiceMessage duration={m.voiceDurationSec ?? 0} uri={m.mediaUri} /> : null}
                <ReactionBar reactions={m.reactions} onToggle={(emoji) => toggleReaction(m.id, emoji)} />
              </View>
            );
          }}
        />

        {showScrollToBottom && (
          <Pressable
            style={[styles.scrollBtn, { backgroundColor: colors.bgElevated }]}
            onPress={() => listRef.current?.scrollToEnd({ animated: true })}
          >
            <Ionicons name="chevron-down" size={20} color={colors.primary} />
          </Pressable>
        )}
      </View>

      {!selectionMode && (
        <MessageInput
          replyTo={replyTo}
          onDismissReply={() => setReplyTo(null)}
          onSend={handleSend}
          onAttach={() => setComposerVisible(true)}
          onVoice={() => setComposerVisible(true)}
          selectedMedia={selectedMedia}
          onClearMedia={() => setSelectedMedia(null)}
        />
      )}

      <MediaComposer visible={composerVisible} onClose={() => setComposerVisible(false)} onSelected={handleMedia} />

      
      {selectionMode ? (
        <View style={[styles.selectionToolbar, { backgroundColor: colors.bgElevated, borderTopColor: colors.divider }]}>
          {[
            { key: "copy", icon: "copy-outline", label: "Copy", color: colors.textDim },
            { key: "forward", icon: "arrow-redo-outline", label: "Forward", color: colors.textDim },
            { key: "star", icon: "star-outline", label: "Star", color: colors.textDim },
            { key: "delete", icon: "trash-outline", label: "Delete", color: "#E57373" },
            { key: "share", icon: "share-outline", label: "Share", color: colors.textDim },
            { key: "report", icon: "flag-outline", label: "Report", color: "#E57373" },
          ].map((a) => (
            <Pressable
              key={a.key}
              style={styles.toolItem}
              onPress={() => {
                if (a.key === "delete") {
                  setPendingDeleteIds([...selectedIds]);
                  setDeleteOpen(true);
                } else if (a.key === "star") {
                  [...selectedIds].forEach((id) => {
                    const m = messages.find((x) => x.id === id);
                    if (m) toggleStar(m.id);
                  });
                } else if (a.key === "copy") {
                  const text = messages
                    .filter((m) => selectedIds.has(m.id) && m.text)
                    .map((m) => m.text)
                    .join("\n");
                  if (text) {
                    // lazy import avoided; Clipboard used in menu
                    void import("expo-clipboard").then((c) => c.setStringAsync(text));
                  }
                } else {
                  Alert.alert(a.label, `${a.label} ready for ${selectedIds.size} message(s).`);
                }
              }}
            >
              <Ionicons name={a.icon as any} size={20} color={a.color} />
              <Text style={[styles.toolLabel, { color: a.color }]}>{a.label}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}

      <DeleteMessageDialog
        visible={deleteOpen}
        count={pendingDeleteIds.length || selectedIds.size}
        canDeleteForEveryone={
          (pendingDeleteIds.length ? pendingDeleteIds : [...selectedIds]).every((id) => {
            const m = messages.find((x) => x.id === id);
            return !!m?.isOutgoing;
          })
        }
        onCancel={() => {
          setDeleteOpen(false);
          setPendingDeleteIds([]);
        }}
        onDeleteForMe={() => {
          const ids = pendingDeleteIds.length ? pendingDeleteIds : [...selectedIds];
          ids.forEach((id) => deleteMessage(id, "me"));
          setDeleteOpen(false);
          setPendingDeleteIds([]);
          exitSelection();
        }}
        onDeleteForEveryone={() => {
          const ids = pendingDeleteIds.length ? pendingDeleteIds : [...selectedIds];
          ids.forEach((id) => deleteMessage(id, "everyone"));
          setDeleteOpen(false);
          setPendingDeleteIds([]);
          exitSelection();
        }}
      />

      <MessageMenu
        message={menuMessage}
        onClose={() => setMenuMessage(null)}
        onReply={(m) => setReplyTo(m)}
        onStar={(m) => toggleStar(m.id)}
        onDelete={(m) => {
          setPendingDeleteIds([m.id]);
          setDeleteOpen(true);
          setMenuMessage(null);
        }}
        onSelect={(m) => enterSelection(m.id)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  wallpaper: { flex: 1 },
  listContent: { padding: 12, paddingBottom: 4 },
  selectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  selectionCount: { ...typography.bodyMedium },
  featureBar: { flexDirection:"row", justifyContent:"space-around", paddingVertical:6, backgroundColor:"rgba(18,140,126,.08)" },
  featureText: { color:"#128c7e", fontSize:12, fontWeight:"700" },
  scrollBtn: {
    position: "absolute",
    right: 14,
    bottom: 14,
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
});

export default ChatScreen;
