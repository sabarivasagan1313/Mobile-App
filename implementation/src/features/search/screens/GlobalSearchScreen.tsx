import React, { useEffect } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAppTheme } from "@/theme/ThemeContext";
import SearchBar from "../components/SearchBar";
import SearchFilterBar from "../components/SearchFilter";
import SearchResult from "../components/SearchResult";
import { useSearch } from "../hooks/useSearch";
import { startSearchSocket } from "@/sockets/searchSocket";
import { DatePreset } from "../types/search.types";

const DATE_PRESETS: { key: DatePreset; label: string }[] = [
  { key: "any", label: "Any time" },
  { key: "today", label: "Today" },
  { key: "yesterday", label: "Yesterday" },
  { key: "last7", label: "Last 7 days" },
  { key: "last30", label: "Last 30 days" },
];

export default function GlobalSearchScreen() {
  const { colors } = useAppTheme();
  const navigation = useNavigation<any>();
  const s = useSearch();

  useEffect(() => {
    void s.initialize?.();
    return startSearchSocket();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      void s.search();
    }, 280);
    return () => clearTimeout(t);
  }, [s.query, s.filter, s.datePreset]);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <View style={styles.top}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={{ fontSize: 30, color: colors.primary }}>‹</Text>
        </Pressable>
        <View style={{ flex: 1 }}>
          <SearchBar
            value={s.query}
            onChangeText={s.setQuery}
            placeholder="Search messages, media, contacts…"
          />
        </View>
      </View>

      <SearchFilterBar value={s.filter} onChange={s.setFilter} />

      <View style={styles.dateRow}>
        {DATE_PRESETS.map((p) => (
          <Pressable
            key={p.key}
            onPress={() => s.setDatePreset?.(p.key)}
            style={[
              styles.dateChip,
              {
                backgroundColor: s.datePreset === p.key ? colors.primarySoft : colors.bgElevated,
              },
            ]}
          >
            <Text style={{ color: s.datePreset === p.key ? colors.primary : colors.textDim, fontSize: 12, fontWeight: "700" }}>
              {p.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        onPress={() => navigation.navigate("MessageManagement", {})}
        style={[styles.manage, { backgroundColor: colors.bgElevated }]}
      >
        <Text style={{ color: colors.primary, fontWeight: "700" }}>Manage Messages · Multi-select</Text>
      </Pressable>
      <Pressable
        onPress={() => navigation.navigate("MediaSearch")}
        style={[styles.manage, { backgroundColor: colors.bgElevated, marginTop: 0 }]}
      >
        <Text style={{ color: colors.primary, fontWeight: "700" }}>Media search grid</Text>
      </Pressable>

      {!s.query ? (
        <View style={{ padding: 16 }}>
          <Text style={{ color: colors.text, fontWeight: "800", fontSize: 16 }}>Recent searches</Text>
          {s.recent.map((x) => (
            <Pressable key={x} onPress={() => s.setQuery(x)}>
              <Text style={[styles.recent, { color: colors.textDim }]}>{x}</Text>
            </Pressable>
          ))}
          {s.recent.length > 0 ? (
            <Pressable onPress={s.clearRecent}>
              <Text style={{ color: colors.primary, marginTop: 8 }}>Clear history</Text>
            </Pressable>
          ) : (
            <Text style={{ color: colors.textDim, marginTop: 8 }}>No recent searches</Text>
          )}
        </View>
      ) : null}

      {s.loading ? (
        <View style={{ padding: 12, flexDirection: "row", gap: 8, alignItems: "center" }}>
          <ActivityIndicator color={colors.primary} />
          <Text style={{ color: colors.textDim }}>Searching…</Text>
        </View>
      ) : null}
      {s.error ? <Text style={{ color: colors.danger, padding: 12 }}>{s.error}</Text> : null}

      <FlatList
        data={s.results}
        keyExtractor={(x) => x.id}
        onEndReached={() => void s.loadMore()}
        onEndReachedThreshold={0.5}
        renderItem={({ item }) => (
          <SearchResult
            item={item}
            query={s.query}
            onPress={() =>
              navigation.navigate("SearchResults", {
                resultId: item.id,
                chatId: item.chatId,
                messageId: item.messageId,
              })
            }
          />
        )}
        ListEmptyComponent={
          s.query && !s.loading ? (
            <Text style={[styles.empty, { color: colors.textDim }]}>No results found.</Text>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 8 },
  recent: { paddingVertical: 9 },
  empty: { textAlign: "center", padding: 30 },
  manage: { marginHorizontal: 12, marginVertical: 6, padding: 10, borderRadius: 10 },
  dateRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, paddingHorizontal: 12, marginBottom: 4 },
  dateChip: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14 },
});
