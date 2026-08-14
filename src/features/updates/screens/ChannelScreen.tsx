import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Pressable,
  Share,
  StyleSheet,
  Text,
  View,
} from "react-native";
import * as Clipboard from "expo-clipboard";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useAppTheme } from "@/theme/ThemeContext";
import ChannelUpdateCard from "../components/ChannelUpdate";
import UpdateReaction from "../components/UpdateReaction";
import { useUpdatesStore } from "../state/updatesStore";

export default function ChannelScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { colors } = useAppTheme();
  const channelId = route.params?.channelId as string;
  const {
    channels,
    getUpdates,
    markChannelRead,
    follow,
    unfollow,
    toggleMute,
    reactToUpdate,
    reportUpdate,
    forwardUpdate,
    loadChannelUpdates,
    updatePages,
  } = useUpdatesStore();

  const channel = channels.find((c) => c.id === channelId);
  const updates = getUpdates(channelId);
  const pageMeta = updatePages[channelId] ?? { page: 1, hasMore: true };
  const [loadingMore, setLoadingMore] = useState(false);
  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    if (channelId) {
      void markChannelRead(channelId);
      void loadChannelUpdates(channelId, true);
    }
  }, [channelId, markChannelRead, loadChannelUpdates]);

  const page = useMemo(() => updates.slice(0, visibleCount), [updates, visibleCount]);

  if (!channel) {
    return (
      <SafeAreaView style={[styles.root, { backgroundColor: colors.bg }]}>
        <Text style={{ color: colors.text, padding: 20 }}>Channel not found.</Text>
      </SafeAreaView>
    );
  }

  const onAction = (updateId: string, action: "copy" | "forward" | "report") => {
    const u = updates.find((x) => x.id === updateId);
    if (!u) return;
    if (action === "copy") {
      void Clipboard.setStringAsync(u.text || u.link || "");
      Alert.alert("Copied", "Update copied to clipboard.");
    } else if (action === "forward") {
      forwardUpdate(channelId, updateId);
      Alert.alert("Forwarded", "Marked as forwarded (connect chat picker in production).");
    } else {
      reportUpdate(channelId, updateId);
      Alert.alert("Reported", "Thanks for the report.");
    }
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.bg }]} edges={["top"]}>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={{ color: colors.primary, fontSize: 28 }}>‹</Text>
        </Pressable>
        <Pressable
          style={styles.identity}
          onPress={() => navigation.navigate("ChannelInfo", { channelId })}
        >
          <Image source={{ uri: channel.avatar }} style={styles.avatar} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.name, { color: colors.text }]}>
              {channel.name} {channel.verified ? "✓" : ""}
            </Text>
            <Text style={{ color: colors.textDim, fontSize: 12 }}>
              {channel.followers.toLocaleString()} followers
            </Text>
          </View>
        </Pressable>
        <Pressable onPress={() => navigation.navigate("ChannelInfo", { channelId })}>
          <Text style={{ color: colors.textDim }}>Info</Text>
        </Pressable>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={[styles.chip, { backgroundColor: colors.primarySoft }]}
          onPress={() => void (channel.isFollowing ? unfollow(channelId) : follow(channelId))}
        >
          <Text style={{ color: colors.primary, fontWeight: "700" }}>
            {channel.isFollowing ? "Following" : "Follow"}
          </Text>
        </Pressable>
        <Pressable
          style={[styles.chip, { backgroundColor: colors.bgElevated }]}
          onPress={() => void toggleMute(channelId)}
        >
          <Text style={{ color: colors.text, fontWeight: "600" }}>
            {channel.isMuted ? "Unmute" : "Mute"}
          </Text>
        </Pressable>
        <Pressable
          style={[styles.chip, { backgroundColor: colors.bgElevated }]}
          onPress={() =>
            void Share.share({
              message: `Check out ${channel.name} (@${channel.username}) on WhatsApp Clone`,
            })
          }
        >
          <Text style={{ color: colors.text, fontWeight: "600" }}>Share</Text>
        </Pressable>
        {channel.isAdmin ? (
          <Pressable
            style={[styles.chip, { backgroundColor: colors.primary }]}
            onPress={() => navigation.navigate("ChannelAdmin", { channelId })}
          >
            <Text style={{ color: "#fff", fontWeight: "700" }}>Admin</Text>
          </Pressable>
        ) : null}
      </View>

      <FlatList
        data={page}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 12, paddingBottom: 40 }}
        onEndReached={async () => {
          if (!pageMeta.hasMore || loadingMore) return;
          setLoadingMore(true);
          await loadChannelUpdates(channelId);
          setVisibleCount((c) => c + 8);
          setLoadingMore(false);
        }}
        onEndReachedThreshold={0.4}
        ListEmptyComponent={
          <Text style={{ color: colors.textDim, textAlign: "center", marginTop: 40 }}>
            No updates yet.
          </Text>
        }
        ListFooterComponent={loadingMore ? <ActivityIndicator color={colors.primary} /> : null}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.bgElevated }]}>
            <ChannelUpdateCard item={item} />
            <UpdateReaction
              reactions={item.reactions}
              onReact={(emoji) => reactToUpdate(channelId, item.id, emoji)}
            />
            <View style={styles.rowActions}>
              <Pressable onPress={() => onAction(item.id, "copy")}>
                <Text style={{ color: colors.primary }}>Copy</Text>
              </Pressable>
              <Pressable onPress={() => onAction(item.id, "forward")}>
                <Text style={{ color: colors.primary }}>Forward</Text>
              </Pressable>
              <Pressable onPress={() => onAction(item.id, "report")}>
                <Text style={{ color: colors.danger }}>Report</Text>
              </Pressable>
            </View>
            {item.reported ? (
              <Text style={{ color: colors.textDim, marginTop: 4, fontSize: 12 }}>Reported</Text>
            ) : null}
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  topBar: { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, gap: 8 },
  identity: { flex: 1, flexDirection: "row", alignItems: "center", gap: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  name: { fontWeight: "800", fontSize: 16 },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: 8, padding: 12 },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16 },
  card: { borderRadius: 14, padding: 12, marginBottom: 12 },
  rowActions: { flexDirection: "row", gap: 16, marginTop: 10 },
});
