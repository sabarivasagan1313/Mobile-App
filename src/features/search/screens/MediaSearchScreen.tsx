import React, { useEffect, useMemo, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAppTheme } from "@/theme/ThemeContext";
import { useSearchStore } from "../state/searchStore";
import { SearchResult } from "../types/search.types";

const gap = 12;
const width = (Dimensions.get("window").width - 32 - gap) / 2;

const DEMO_MEDIA: SearchResult[] = [
  {
    id: "m1",
    kind: "photos",
    title: "Aurora hero concept",
    subtitle: "Maya Chen · Product Team",
    mediaUri: "https://picsum.photos/seed/aurora/600/600",
    timestamp: Date.now() - 3600000,
  },
  {
    id: "m2",
    kind: "videos",
    title: "Launch teaser",
    subtitle: "Noah Williams · Marketing",
    mediaUri: "https://picsum.photos/seed/launch/600/600",
    timestamp: Date.now() - 7200000,
  },
  {
    id: "m3",
    kind: "gifs",
    title: "Celebration.gif",
    subtitle: "Priya Shah · Leadership",
    mediaUri: "https://picsum.photos/seed/celeb/600/600",
    timestamp: Date.now() - 86400000,
  },
  {
    id: "m4",
    kind: "audio",
    title: "Voice note",
    subtitle: "Maya Chen · Product Team",
    text: "01:28 · MP3",
    timestamp: Date.now() - 5400000,
  },
];

export default function MediaSearchScreen() {
  const navigation = useNavigation<any>();
  const { colors, isDark } = useAppTheme();
  const { results, initialize, setFilter, setQuery, search } = useSearchStore();
  const [q, setQ] = useState("");
  const [preview, setPreview] = useState<SearchResult | null>(null);
  const soft = isDark ? colors.glass : "#F1F5F9";

  useEffect(() => {
    void initialize();
    setFilter("photos");
    setQuery("a");
    void search();
  }, []);

  const media = useMemo(() => {
    const fromStore = results.filter((r) =>
      ["photos", "videos", "documents", "audio", "links", "gifs"].includes(r.kind),
    );
    const base = fromStore.length ? fromStore : DEMO_MEDIA;
    if (!q.trim()) return base;
    const t = q.toLowerCase();
    return base.filter(
      (r) =>
        r.title.toLowerCase().includes(t) ||
        (r.subtitle || "").toLowerCase().includes(t),
    );
  }, [results, q]);

  if (preview?.kind === "audio" || (preview && !preview.mediaUri && preview.kind === "audio")) {
    const item = preview;
    return (
      <SafeAreaView style={styles.previewRoot} edges={["top", "bottom"]}>
        <View style={styles.previewHeader}>
          <Pressable style={styles.roundBtn} onPress={() => setPreview(null)}>
            <Ionicons name="close" size={20} color="#fff" />
          </Pressable>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.previewTitle}>Voice note</Text>
            <Text style={styles.previewSub}>Today · 1.2 MB</Text>
          </View>
          <Pressable style={styles.roundBtn} onPress={() => void Share.share({ message: item.title })}>
            <Ionicons name="arrow-redo" size={18} color="#fff" />
          </Pressable>
        </View>
        <View style={styles.voiceCard}>
          <View style={styles.voiceInner}>
            <Ionicons name="headset" size={42} color="#fff" />
            <View style={styles.waveRow}>
              {Array.from({ length: 16 }).map((_, i) => (
                <View key={i} style={[styles.wave, { height: 8 + ((i * 7) % 22) }]} />
              ))}
            </View>
          </View>
        </View>
        <Text style={styles.voiceName}>{item.title}</Text>
        <Text style={styles.voiceMeta}>{item.subtitle}</Text>
        <Text style={styles.voiceMeta}>{item.text || "01:28 · MP3"}</Text>
        <View style={styles.actions}>
          <Pressable style={styles.actionBtn} onPress={() => Alert.alert("Download", "Saved to device (demo).")}>
            <Ionicons name="download-outline" size={18} color="#fff" />
            <Text style={styles.actionText}>Download</Text>
          </Pressable>
          <Pressable style={styles.actionBtn} onPress={() => void Share.share({ message: item.title })}>
            <Ionicons name="share-outline" size={18} color="#fff" />
            <Text style={styles.actionText}>Share</Text>
          </Pressable>
          <Pressable style={styles.actionBtn} onPress={() => Alert.alert("Forward", "Pick a chat to forward (demo).")}>
            <Ionicons name="arrow-redo-outline" size={18} color="#fff" />
            <Text style={styles.actionText}>Forward</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.bg }]} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={[styles.back, { backgroundColor: soft }]} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </Pressable>
        <View style={{ flex: 1, alignItems: "center" }}>
          <Text style={[styles.eyebrow, { color: colors.textFaint }]}>SHARED CONTENT</Text>
          <Text style={[styles.title, { color: colors.text }]}>Media</Text>
        </View>
        <Pressable style={[styles.back, { backgroundColor: soft }]}>
          <Ionicons name="ellipsis-horizontal" size={18} color={colors.text} />
        </Pressable>
      </View>

      <View style={[styles.searchBox, { backgroundColor: soft }]}>
        <Ionicons name="search" size={18} color={colors.textFaint} />
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder="Search photos, videos and GIFs"
          placeholderTextColor={colors.textFaint}
          style={[styles.input, { color: colors.text }]}
        />
      </View>

      <View style={styles.sectionHead}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Recently shared</Text>
        <Text style={{ color: colors.textFaint, fontWeight: "600" }}>{media.length} items</Text>
      </View>

      <FlatList
        data={media}
        keyExtractor={(i) => i.id}
        numColumns={2}
        columnWrapperStyle={{ gap }}
        contentContainerStyle={{ gap, paddingBottom: 40 }}
        renderItem={({ item }) => {
          const isAudio = item.kind === "audio";
          const isVideo = item.kind === "videos";
          const isGif = item.kind === "gifs";
          return (
            <Pressable
              style={styles.card}
              onPress={() => {
                if (isAudio) setPreview(item);
                else if (item.mediaUri)
                  navigation.navigate("MediaViewer", {
                    uri: item.mediaUri,
                    kind: isVideo ? "video" : "image",
                    name: item.title,
                  });
              }}
            >
              {item.mediaUri ? (
                <Image source={{ uri: item.mediaUri }} style={styles.thumb} />
              ) : (
                <View style={[styles.thumb, styles.audioThumb]}>
                  <Ionicons name="headset" size={36} color="#fff" />
                </View>
              )}
              {isVideo ? (
                <View style={styles.playBadge}>
                  <Ionicons name="play" size={16} color="#fff" />
                </View>
              ) : null}
              {isGif ? (
                <View style={styles.gifBadge}>
                  <Text style={styles.gifText}>GIF</Text>
                </View>
              ) : null}
              <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={[styles.cardSub, { color: colors.textFaint }]} numberOfLines={1}>
                {item.subtitle}
              </Text>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: 16 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  back: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: { fontSize: 11, fontWeight: "800", letterSpacing: 1 },
  title: { fontSize: 22, fontWeight: "900" },
  searchBox: {
    height: 48,
    borderRadius: 18,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  input: { flex: 1 },
  sectionHead: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: "800" },
  card: { width },
  thumb: {
    width: "100%",
    height: width,
    borderRadius: 22,
    backgroundColor: "#E2E8F0",
  },
  audioThumb: {
    backgroundColor: "#8B5CF6",
    alignItems: "center",
    justifyContent: "center",
  },
  playBadge: {
    position: "absolute",
    top: width / 2 - 18,
    left: width / 2 - 18,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
  },
  gifBadge: {
    position: "absolute",
    left: 12,
    top: width - 34,
    backgroundColor: "#0F172A",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  gifText: { color: "#fff", fontSize: 10, fontWeight: "800" },
  cardTitle: { marginTop: 8, fontWeight: "800" },
  cardSub: { fontSize: 12, marginTop: 2 },
  previewRoot: { flex: 1, backgroundColor: "#0B1220", paddingHorizontal: 20 },
  previewHeader: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  roundBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  previewTitle: { color: "#fff", fontWeight: "800", fontSize: 17 },
  previewSub: { color: "#94A3B8", marginTop: 2 },
  voiceCard: {
    marginTop: 40,
    borderRadius: 28,
    backgroundColor: "#8B5CF6",
    height: 280,
    alignItems: "center",
    justifyContent: "center",
  },
  voiceInner: { alignItems: "center", gap: 18 },
  waveRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  wave: { width: 4, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.85)" },
  voiceName: { color: "#fff", fontSize: 22, fontWeight: "800", marginTop: 24 },
  voiceMeta: { color: "#94A3B8", marginTop: 4 },
  actions: { flexDirection: "row", gap: 10, marginTop: 28 },
  actionBtn: {
    flex: 1,
    backgroundColor: "#1E293B",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
    gap: 4,
  },
  actionText: { color: "#fff", fontWeight: "700", fontSize: 12 },
});
