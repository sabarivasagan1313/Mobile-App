import { io, Socket } from "socket.io-client";
import { ENV } from "@/config/env";
import { SOCKET_EVENTS } from "@/constants/api";
import { useMessagesStore } from "@/state/messagesStore";
import { useChatsStore } from "@/state/chatsStore";
import { usePresenceStore } from "@/state/presenceStore";
import { RtMessage } from "@/types/realtime";

type ConnectionListener = (connected: boolean) => void;

/**
 * Singleton real-time socket manager.
 * - Real mode: wraps socket.io-client with reconnection + all required events.
 * - Mock mode (ENV.USE_MOCK_API): simulates the same event flow with timers so
 *   send/deliver/seen/typing/presence all work with zero backend in Expo Go.
 * Either way it writes straight into the zustand stores, so screens that read
 * from those stores get live updates without any extra wiring per-screen.
 */
class SocketManager {
  private socket: Socket | null = null;
  private connected = false;
  private listeners: ConnectionListener[] = [];
  private mockTimers: ReturnType<typeof setTimeout>[] = [];
  private currentUserId: string | null = null;

  onConnectionChange(cb: ConnectionListener) {
    this.listeners.push(cb);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== cb);
    };
  }

  private emitConnectionChange(v: boolean) {
    this.connected = v;
    this.listeners.forEach((l) => l(v));
  }

  isConnected() {
    return this.connected;
  }

  connect(userId: string, token: string) {
    this.currentUserId = userId;

    if (ENV.USE_MOCK_API) {
      // Simulate a brief handshake, then mark self + a couple of contacts online.
      const t = setTimeout(() => {
        this.emitConnectionChange(true);
        usePresenceStore.getState().setOnline(userId, true);
      }, 400);
      this.mockTimers.push(t);
      return;
    }

    this.socket = io(ENV.SOCKET_URL, {
      transports: ["websocket"],
      auth: { token },
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 10000,
    });

    this.socket.on(SOCKET_EVENTS.CONNECT, () => this.emitConnectionChange(true));
    this.socket.on(SOCKET_EVENTS.DISCONNECT, () => this.emitConnectionChange(false));
    this.socket.on(SOCKET_EVENTS.CONNECT_ERROR, () => this.emitConnectionChange(false));

    this.socket.on(SOCKET_EVENTS.MESSAGE_NEW, (message: RtMessage) => {
      useMessagesStore.getState().addOrUpdate(message.chatId, message);
      useChatsStore.getState().upsertFromMessage({
        chatId: message.chatId,
        messageId: message.id,
        text: message.text,
        at: message.createdAt,
        incrementUnread: message.senderId !== this.currentUserId,
      });
    });

    this.socket.on(SOCKET_EVENTS.MESSAGE_DELIVERED, ({ chatId, messageId }) => {
      useMessagesStore.getState().setStatus(chatId, messageId, "delivered");
    });

    this.socket.on(SOCKET_EVENTS.MESSAGE_SEEN, ({ chatId, messageId }) => {
      useMessagesStore.getState().setStatus(chatId, messageId, "seen");
    });

    this.socket.on(SOCKET_EVENTS.USER_ONLINE, ({ userId: uid }) => {
      usePresenceStore.getState().setOnline(uid, true);
    });
    this.socket.on(SOCKET_EVENTS.USER_OFFLINE, ({ userId: uid }) => {
      usePresenceStore.getState().setOnline(uid, false);
    });
    this.socket.on(SOCKET_EVENTS.TYPING_START, ({ chatId, userId: uid }) => {
      usePresenceStore.getState().setTyping(chatId, uid, true);
    });
    this.socket.on(SOCKET_EVENTS.TYPING_STOP, ({ chatId, userId: uid }) => {
      usePresenceStore.getState().setTyping(chatId, uid, false);
    });
  }

  disconnect() {
    this.mockTimers.forEach(clearTimeout);
    this.mockTimers = [];
    if (this.currentUserId) usePresenceStore.getState().setOnline(this.currentUserId, false);
    this.socket?.disconnect();
    this.socket = null;
    this.emitConnectionChange(false);
    this.currentUserId = null;
  }

  sendTyping(chatId: string, typing: boolean) {
    if (!this.currentUserId) return;
    if (ENV.USE_MOCK_API) {
      usePresenceStore.getState().setTyping(chatId, this.currentUserId, typing);
      return;
    }
    this.socket?.emit(typing ? SOCKET_EVENTS.TYPING_START : SOCKET_EVENTS.TYPING_STOP, {
      chatId,
      userId: this.currentUserId,
    });
  }

  /** Core send flow: optimistic "sending" -> "sent" ack -> "delivered" -> "seen". */
  sendMessage(chatId: string, text: string) {
    if (!this.currentUserId) throw new Error("Socket not connected — call connect() after login.");
    const messageId = `m_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const optimistic: RtMessage = {
      id: messageId,
      chatId,
      senderId: this.currentUserId,
      text,
      createdAt: Date.now(),
      status: "sending",
    };
    useMessagesStore.getState().addOrUpdate(chatId, optimistic);
    useChatsStore.getState().upsertFromMessage({
      chatId,
      messageId,
      text,
      at: optimistic.createdAt,
      incrementUnread: false,
    });

    if (ENV.USE_MOCK_API) {
      this.mockSendFlow(chatId, messageId);
      return optimistic;
    }

    this.socket?.emit(SOCKET_EVENTS.MESSAGE_SEND, optimistic, (ack: { ok: boolean }) => {
      useMessagesStore.getState().setStatus(chatId, messageId, ack?.ok ? "sent" : "failed");
    });
    return optimistic;
  }

  private mockSendFlow(chatId: string, messageId: string) {
    const store = useMessagesStore.getState();
    this.mockTimers.push(setTimeout(() => store.setStatus(chatId, messageId, "sent"), 300));
    this.mockTimers.push(setTimeout(() => store.setStatus(chatId, messageId, "delivered"), 1200));
    this.mockTimers.push(
      setTimeout(() => store.setStatus(chatId, messageId, "seen"), 2000 + Math.random() * 2000)
    );
  }
}

export const socketManager = new SocketManager();


export function isMockMode() {
  return ENV.USE_MOCK_API;
}
