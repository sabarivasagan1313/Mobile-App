
import * as ImagePicker from "expo-image-picker";
import { Socket } from "socket.io-client";
import { StatusItem, StatusPrivacyConfig } from "../types/status.types";
import { useStatusStore } from "../state/statusStore";

export const STATUS_EVENTS = {
  created: "status:created",
  viewed: "status:viewed",
  deleted: "status:deleted",
  expired: "status:expired",
  reaction: "status:reaction",
  reply: "status:reply",
} as const;

export async function pickStatusMedia(kind: "image" | "video") {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) throw new Error("Media library permission was not granted.");
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: kind === "video" ? ["videos"] : ["images"],
    allowsEditing: kind === "image",
    quality: 0.82,
    videoMaxDuration: 60,
  });
  if (result.canceled || !result.assets[0]) return null;
  return result.assets[0];
}

export async function captureStatusMedia(kind: "image" | "video") {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) throw new Error("Camera permission was not granted.");
  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: kind === "video" ? ["videos"] : ["images"],
    allowsEditing: kind === "image",
    quality: 0.82,
    videoMaxDuration: 60,
  });
  if (result.canceled || !result.assets[0]) return null;
  return result.assets[0];
}

export function createLocalStatus(input: Omit<StatusItem, "id" | "createdAt" | "expiresAt" | "viewers" | "reactions" | "replies" | "uploadProgress" | "uploadState">): StatusItem {
  const now = Date.now();
  return {
    ...input,
    id: `status-${now}-${Math.random().toString(36).slice(2)}`,
    createdAt: now,
    expiresAt: now + 24 * 60 * 60 * 1000,
    viewers: [],
    reactions: [],
    replies: [],
    uploadProgress: 0,
    uploadState: "queued",
  };
}

export function connectStatusSocket(socket: Socket) {
  const store = useStatusStore.getState();
  socket.on(STATUS_EVENTS.created, (status: StatusItem) => store.addStatus(status));
  socket.on(STATUS_EVENTS.viewed, ({ id, viewer }: { id: string; viewer: StatusItem["viewers"][number] }) => store.markViewed(id, viewer));
  socket.on(STATUS_EVENTS.deleted, ({ id }: { id: string }) => store.deleteStatus(id));
  socket.on(STATUS_EVENTS.expired, ({ id }: { id: string }) => store.deleteStatus(id));
  socket.on(STATUS_EVENTS.reaction, ({ id, emoji, userId }: { id: string; emoji: string; userId: string }) => store.react(id, emoji, userId));
  socket.on(STATUS_EVENTS.reply, (reply) => store.reply(reply));
  return () => Object.values(STATUS_EVENTS).forEach((event) => socket.off(event));
}

export async function uploadStatusWithProgress(
  status: StatusItem,
  onProgress: (progress: number) => void,
  upload?: (status: StatusItem, progress: (p: number) => void) => Promise<void>,
) {
  useStatusStore.getState().updateUpload(status.id, 0, "uploading");
  try {
    if (upload) await upload(status, onProgress);
    else {
      for (let p = 10; p <= 100; p += 10) {
        await new Promise((resolve) => setTimeout(resolve, 35));
        onProgress(p);
        useStatusStore.getState().updateUpload(status.id, p, p === 100 ? "ready" : "uploading");
      }
    }
  } catch {
    useStatusStore.getState().updateUpload(status.id, status.uploadProgress, "failed");
    throw new Error("Status upload failed.");
  }
}

export async function updateStatusPrivacy(config: StatusPrivacyConfig) {
  useStatusStore.getState().setPrivacy(config);
}
