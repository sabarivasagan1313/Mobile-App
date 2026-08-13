import { socketManager } from "@/sockets/socketManager";
import { useMessagesStore } from "@/state/messagesStore";
import { useChatsStore } from "@/state/chatsStore";

/**
 * Orchestration layer above socket + stores:
 * - loads cache first for instant UI,
 * - queues sends made while offline and flushes them on reconnect,
 * - retries "failed" messages.
 */
class MessageService {
  private outbox: Array<{ chatId: string; text: string }> = [];

  async openChat(chatId: string) {
    return useMessagesStore.getState().loadCached(chatId);
  }

  send(chatId: string, text: string, isOnline: boolean) {
    if (!isOnline) {
      this.outbox.push({ chatId, text });
      // Still show it optimistically as "sending" so the UI has something to render.
      useMessagesStore.getState().addOrUpdate(chatId, {
        id: `local_${Date.now()}`,
        chatId,
        senderId: "me",
        text,
        createdAt: Date.now(),
        status: "sending",
      });
      return;
    }
    socketManager.sendMessage(chatId, text);
  }

  /** Call when connectivity returns: flush queued sends and re-mark chat order. */
  async syncAfterReconnect() {
    const queued = [...this.outbox];
    this.outbox = [];
    for (const item of queued) {
      socketManager.sendMessage(item.chatId, item.text);
    }
    await useChatsStore.getState().loadFromCache();
  }
}

export const messageService = new MessageService();
