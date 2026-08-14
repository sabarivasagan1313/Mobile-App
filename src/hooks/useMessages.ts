import { useCallback, useEffect, useMemo, useState } from "react";
import { Message } from "@/types";
import { generateMessages } from "@/data/messages";
import { MediaAttachment } from "@/types/task56";

let idCounter = 9000;

export function useMessages(chatId: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    setMessages(generateMessages(chatId));
  }, [chatId]);

  const visibleMessages = useMemo(
    () =>
      messages
        .filter((m) => !m.deleted)
        .sort((a, b) => a.timestamp - b.timestamp),
    [messages],
  );

  const sendMessage = useCallback(
    (text: string, replyToId?: string | null) => {
      const newMessage: Message = {
        id: `m${idCounter++}`,
        chatId,
        type: "text",
        text,
        senderId: "me",
        senderName: "You",
        isOutgoing: true,
        timestamp: Date.now(),
        status: "sent",
        replyToId: replyToId ?? null,
        starred: false,
      };
      setMessages((prev) => [...prev, newMessage]);

      // simulate delivery -> read progression
      setTimeout(() => {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === newMessage.id ? { ...m, status: "delivered" } : m,
          ),
        );
      }, 800);
      setTimeout(() => {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === newMessage.id ? { ...m, status: "read" } : m,
          ),
        );
        // simulate a typing reply
        setIsTyping(true);
      }, 1800);
      setTimeout(() => setIsTyping(false), 3600);
    },
    [chatId],
  );

  const sendMedia = useCallback((attachment: MediaAttachment, replyToId?: string | null) => {
    const newMessage: Message = {
      id: `m${idCounter++}`,
      chatId,
      type: attachment.kind === "document" ? "document" : attachment.kind,
      text: attachment.kind === "image" ? "Photo" : attachment.kind === "video" ? "Video" : attachment.kind === "audio" ? "Voice message" : attachment.name,
      imageUri: attachment.kind === "image" ? attachment.uri : undefined,
      mediaUri: attachment.uri,
      fileName: attachment.name,
      fileSize: attachment.size,
      mimeType: attachment.mimeType,
      voiceDurationSec: attachment.durationMs ? Math.round(attachment.durationMs / 1000) : undefined,
      uploadProgress: 0,
      uploadState: "uploading",
      senderId: "me",
      senderName: "You",
      isOutgoing: true,
      timestamp: Date.now(),
      status: "sent",
      replyToId: replyToId ?? null,
      starred: false,
    };
    setMessages(prev => [...prev, newMessage]);
    let progress = 0;
    const timer = setInterval(() => {
      progress += 0.2;
      setMessages(prev => prev.map(m => m.id === newMessage.id ? {...m, uploadProgress: Math.min(progress,1), uploadState: progress >= 1 ? "sent" : "uploading"} : m));
      if (progress >= 1) clearInterval(timer);
    }, 120);
  }, [chatId]);

  const toggleReaction = useCallback((id: string, emoji: string) => {
    setMessages(prev => prev.map(m => {
      if (m.id !== id) return m;
      const reactions = {...(m.reactions ?? {})};
      const users = new Set(reactions[emoji] ?? []);
      if (users.has("me")) users.delete("me"); else users.add("me");
      if (users.size) reactions[emoji] = [...users]; else delete reactions[emoji];
      return {...m, reactions};
    }));
  }, []);

  const toggleStar = useCallback((id: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, starred: !m.starred } : m)),
    );
  }, []);

  const deleteMessage = useCallback((id: string, mode: "me" | "everyone" = "me") => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              deleted: true,
              text: mode === "everyone" ? "This message was deleted" : m.text,
              deletedForEveryone: mode === "everyone",
            }
          : m,
      ),
    );
  }, []);

  const deleteSelected = useCallback((mode: "me" | "everyone" = "me") => {
    setMessages((prev) =>
      prev.map((m) =>
        selectedIds.has(m.id)
          ? {
              ...m,
              deleted: true,
              text: mode === "everyone" ? "This message was deleted" : m.text,
              deletedForEveryone: mode === "everyone",
            }
          : m,
      ),
    );
    setSelectedIds(new Set());
    setSelectionMode(false);
  }, [selectedIds]);

  const toggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const enterSelection = useCallback((id: string) => {
    setSelectionMode(true);
    setSelectedIds(new Set([id]));
  }, []);

  const exitSelection = useCallback(() => {
    setSelectionMode(false);
    setSelectedIds(new Set());
  }, []);

  return {
    messages: visibleMessages,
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
  };
}
