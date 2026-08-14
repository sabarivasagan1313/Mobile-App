import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useAppTheme } from "@/theme/ThemeContext";
import ChannelItem from "../components/ChannelItem";
import StatusSection from "../components/StatusSection";
import BroadcastItem from "../components/BroadcastItem";
import { useUpdatesStore } from "../state/updatesStore";
import { startUpdatesSocket } from "@/sockets/updatesSocket";
import { Channel } from "../types/updates.types";

type Section = "following" | "discover" | "broadcasts";

export default function UpdatesHubScreen() {
  const navigation = useNavigation<any>();
  const { colors } = useAppTheme();
  const {
    channels,
    broadcasts,
    status,
    error,
    badgeCount,
    initialize,
    refresh,
    loadMore,
    markNotificationsRead,
  } = useUpdatesStore();
  const [section, setSection] = useState<Section>("following");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    void initialize();
    return startUpdatesSocket();
  }, [initialize]);

  const following = useMemo(() => channels.filter((c) => c.isFollowing), [channels]);
  const discover = useMemo(() => channels.filter((c) => !c.isFollowing), [channels]);

  const data: Channel[] | typeof broadcasts =
    section === "broadcasts" ? broadcasts : section === "following" ? following : discover;

  const onOpenChannel = useCallback(
    (id: string) => {
      navigation.navigate("Channel", { channelId: id });
    },
    [navigation],
  );

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.bg }]} edges={["top"]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>Updates</Text>
          {badgeCount > 0 ? (
            <Text style={{ color: colors.primary, fontSize: 12 }}>{badgeCount} new</Text>
          ) : null}
        </View>
        <View style={styles.headerActions}>
          <Pressable onPress={() => navigation.navigate("ChannelSearch")} style={styles.iconBtn}>
            <Text style={{ fontSize: 18 }}>🔍</Text>
          </Pressable>
          <Pressable onPress={() => navigation.navigate("CreateChannel")} style={styles.iconBtn}>
            <Text style={{ fontSize: 22, color: colors.primary }}>+</Text>
          </Pressable>
          <Pressable
            onPress={() => {
              setMenuOpen((v) => !v);
              markNotificationsRead();
            }}
            style={styles.iconBtn}
          >
            <Text style={{ fontSize: 20, color: colors.text }}>⋮</Text>
          </Pressable>
        </View>
      </View>

      {menuOpen ? (
        <View style={[styles.menu, { backgroundColor: colors.bgElevated }]}>
          <Pressable
            onPress={() => {
              setMenuOpen(false);
              navigation.navigate("BroadcastList");
            }}
          >
            <Text style={[styles.menuItem, { color: colors.text }]}>Broadcast lists</Text>
          </Pressable>
          <Pressable
            onPress={() => {
              setMenuOpen(false);
              navigation.navigate("CreateChannel");
            }}
          >
            <Text style={[styles.menuItem, { color: colors.text }]}>Create channel</Text>
          </Pressable>
          <Pressable
            onPress={() => {
              setMenuOpen(false);
              navigation.navigate("ChannelSearch");
            }}
          >
            <Text style={[styles.menuItem, { color: colors.text }]}>Search channels</Text>
          </Pressable>
          <Pressable onPress={() => setMenuOpen(false)}>
            <Text style={[styles.menuItem, { color: colors.textDim }]}>Close</Text>
          </Pressable>
        </View>
      ) : null}

      <View style={styles.tabs}>
        {(
          [
            ["following", "Channels"],
            ["discover", "Discover"],
            ["broadcasts", "Broadcasts"],
          ] as const
        ).map(([key, label]) => (
          <Pressable
            key={key}
            onPress={() => setSection(key)}
            style={[
              styles.tab,
              section === key && { backgroundColor: colors.primarySoft, borderColor: colors.primary },
            ]}
          >
            <Text style={{ color: section === key ? colors.primary : colors.textDim, fontWeight: "700" }}>
              {label}
            </Text>
          </Pressable>
        ))}
      </View>

      {status === "loading" && channels.length === 0 ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.primary} />
          <Text style={{ color: colors.textDim, marginTop: 8 }}>Loading updates…</Text>
        </View>
      ) : status === "error" ? (
        <View style={styles.center}>
          <Text style={{ color: colors.danger }}>{error || "Something went wrong"}</Text>
          <Pressable onPress={() => void refresh()} style={{ marginTop: 12 }}>
            <Text style={{ color: colors.primary, fontWeight: "700" }}>Retry</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={data as any[]}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl
              refreshing={status === "refreshing"}
              onRefresh={() => void refresh()}
              tintColor={colors.primary}
            />
          }
          onEndReached={() => void loadMore()}
          onEndReachedThreshold={0.4}
          ListHeaderComponent={
            <View>
              <StatusSection />
              <Text style={[styles.sectionLabel, { color: colors.textDim }]}>
                {section === "following"
                  ? "Followed channels"
                  : section === "discover"
                    ? "Discover channels"
                    : "Your broadcast lists"}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={{ color: colors.textDim }}>
                {section === "broadcasts"
                  ? "No broadcast lists yet. Create one from the menu."
                  : section === "following"
                    ? "You are not following any channels."
                    : "No channels to discover."}
              </Text>
            </View>
          }
          ListFooterComponent={
            status === "loadingMore" ? (
              <ActivityIndicator style={{ margin: 16 }} color={colors.primary} />
            ) : null
          }
          renderItem={({ item }) =>
            section === "broadcasts" ? (
              <BroadcastItem
                item={item as any}
                onPress={() => navigation.navigate("BroadcastList")}
              />
            ) : (
              <ChannelItem item={item as Channel} onPress={() => onOpenChannel(item.id)} />
            )
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { fontSize: 24, fontWeight: "800" },
  headerActions: { flexDirection: "row", alignItems: "center", gap: 4 },
  iconBtn: { padding: 8 },
  menu: { marginHorizontal: 16, borderRadius: 12, padding: 8, marginBottom: 8 },
  menuItem: { paddingVertical: 10, paddingHorizontal: 8, fontWeight: "600" },
  tabs: { flexDirection: "row", paddingHorizontal: 12, gap: 8, marginBottom: 4 },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "transparent",
  },
  sectionLabel: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
    fontSize: 12,
    textTransform: "uppercase",
    fontWeight: "700",
  },
  center: { padding: 40, alignItems: "center" },
});
