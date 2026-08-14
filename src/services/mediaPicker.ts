
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import type { MediaAttachment } from "@/types/task56";

export async function pickGallery(): Promise<MediaAttachment | null> {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) throw new Error("Photo library permission is required.");
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images", "videos"],
    quality: 0.9,
    videoMaxDuration: 300,
  });
  if (result.canceled || !result.assets[0]) return null;
  const a = result.assets[0];
  const kind = a.type === "video" ? "video" : "image";
  return { kind, uri: a.uri, name: a.fileName ?? undefined, mimeType: a.mimeType, size: a.fileSize, durationMs: a.duration ?? undefined, uploadState: "queued", progress: 0 };
}

export async function takeCameraPhoto(): Promise<MediaAttachment | null> {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) throw new Error("Camera permission is required.");
  const result = await ImagePicker.launchCameraAsync({ mediaTypes: ["images"], quality: 0.9 });
  if (result.canceled || !result.assets[0]) return null;
  const a = result.assets[0];
  return { kind: "image", uri: a.uri, name: a.fileName ?? "camera-photo.jpg", mimeType: a.mimeType, size: a.fileSize, uploadState: "queued", progress: 0 };
}

export async function pickDocument(): Promise<MediaAttachment | null> {
  const result = await DocumentPicker.getDocumentAsync({
    type: [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-powerpoint",
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "application/zip",
      "text/plain",
      "audio/*",
      "*/*",
    ],
    copyToCacheDirectory: true,
  });
  if (result.canceled || !result.assets[0]) return null;
  const a = result.assets[0];
  const lower = a.name.toLowerCase();
  const kind = a.mimeType?.startsWith("audio/") || /\.(mp3|m4a|wav|aac|ogg)$/i.test(lower) ? "audio" : "document";
  return { kind, uri: a.uri, name: a.name, mimeType: a.mimeType, size: a.size, uploadState: "queued", progress: 0 };
}
