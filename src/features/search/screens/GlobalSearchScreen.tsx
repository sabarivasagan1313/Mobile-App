import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAppTheme } from "@/theme/ThemeContext";
import AdvancedFiltersSheet from "../components/AdvancedFiltersSheet";
import SearchResult from "../components/SearchResult";
import { useSearch } from "../hooks/useSearch";
import { startSearchSocket } from "@/sockets/searchSocket";
import { SearchFilter } from "../types/search.types";

const TABS: { key: SearchFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "messages", label: "Messages" },
  { key: "contacts", label: "Contacts" },
  { key: "groups", label: "Groups" },
];

const SUGGESTIONS = ["Project Aurora", "launch checklist", "Q3 roadmap", "campaign photos"];

export default function GlobalSearchScreen() {
  const navigation = useNavigation<any>();
  const { colors, isDark } = useAppTheme();
  const s = useSearch();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [draftFilters, setDraftFilters] = useState<SearchFilter[]>([]);

  useEffect(() => {
    void s.initialize?.();
    return startSearchSocket();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      void s.search();
    }, 280);
    return () => clearTimeout(t);
  }, [s.query, s.filter, s.filters, s.datePreset]);

  const openFilters = () => {
    setDraftFilters(s.filters?.length ? [...s.filters] : []);
    setFiltersOpen(true);
  };

  const soft = isDark ? colors.glass : "#EEF2F7";
  const accentSoft = isDark ? colors.primarySoft : "#EDE9FE";
  const accent = isDark ? colors.primary : "#7C3AED";

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.bg }]} edges={["top"]}>
      <View style={styles.topRow}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
          <Ionicons name="chevron-back" size={24} color={colors.textDim} />
        </Pressable>
        <Pressable
          style={[styles.chatFab, { backgroundColor: accentSoft }]}
          onPress={() => navigation.navigate("MainTabs")}
        >
          <Ionicons name="chatbubble-ellipses" size={20} color={accent} />
        </Pressable>
      </View>

      <Text style={[styles.eyebrow, { color: accent }]}>FIND ANYTHING</Text>
      <Text style={[styles.hero, { color: colors.text }]}>Search</Text>

      <View style={styles.searchRow}>
        <View style={[styles.searchBox, { backgroundColor: soft }]}>
          <Ionicons name="search" size={18} color={colors.textFaint} />
          <TextInput
            value={s.query}
            onChangeText={s.setQuery}
            placeholder="Search messages, people and media"
            placeholderTextColor={colors.textFaint}
            style={[styles.input, { color: colors.text }]}
            autoFocus
          />
        </View>
        <Pressable style={[styles.filterBtn, { backgroundColor: accentSoft }]} onPress={openFilters}>
          <Ionicons name="options-outline" size={20} color={accent} />
          {(s.filters?.length ?? 0) > 0 ? (
            <View style={[styles.dot, { backgroundColor: accent }]} />
          ) : null}
        </Pressable>
      </View>

      <View style={styles.tabs}>
        {TABS.map((tab) => {
          const active = s.filter === tab.key;
          return (
            <Pressable
              key={tab.key}
              onPress={() => s.setFilter(tab.key)}
              style={[styles.tab, { backgroundColor: active ? accent : soft }]}
            >
              <Text style={{ fontWeight: "700", color: active ? "#fff" : colors.textDim }}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {!s.query ? (
        <View style={styles.body}>
          <View style={styles.sectionHead}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent searches</Text>
            {s.recent.length > 0 ? (
              <Pressable onPress={s.clearRecent}>
                <Text style={{ color: accent, fontWeight: "700" }}>Clear all</Text>
              </Pressable>
            ) : null}
          </View>
          {s.recent.length === 0 ? (
            <Text style={{ color: colors.textFaint }}>No recent searches yet</Text>
          ) : (
            s.recent.map((item) => (
              <Pressable
                key={item}
                style={[styles.recentRow, { borderBottomColor: colors.divider }]}
                onPress={() => s.setQuery(item)}
              >
                <View style={[styles.recentIcon, { backgroundColor: soft }]}>
                  <Ionicons name="time-outline" size={18} color={colors.textDim} />
                </View>
                <Text style={[styles.recentText, { color: colors.text }]}>{item}</Text>
                <Ionicons name="close" size={18} color={colors.textFaint} />
              </Pressable>
            ))
          )}

          <Text style={[styles.sectionTitle, { color: colors.text, marginTop: 22 }]}>
            Suggested searches
          </Text>
          <View style={styles.chips}>
            {SUGGESTIONS.map((sg) => (
              <Pressable
                key={sg}
                style={[styles.chip, { backgroundColor: accentSoft }]}
                onPress={() => s.setQuery(sg)}
              >
                <Ionicons name="sparkles" size={14} color={accent} />
                <Text style={{ color: accent, fontWeight: "700" }}>{sg}</Text>
              </Pressable>
            ))}
          </View>

          <Pressable
            style={[styles.narrowCard, { backgroundColor: isDark ? colors.headerBg : "#312E81" }]}
            onPress={openFilters}
          >
            <View style={styles.narrowIcon}>
              <Ionicons name="options" size={20} color="#fff" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.narrowTitle}>Narrow it down</Text>
              <Text style={styles.narrowSub}>
                Use filters to find photos, documents, audio, locations, polls and more.
              </Text>
            </View>
            <Ionicons name="arrow-forward" size={18} color="#fff" />
          </Pressable>

          {[
            ["Message search", "MessageSearch"],
            ["Media library", "MediaSearch"],
            ["Manage messages", "MessageManagement"],
          ].map(([label, route]) => (
            <Pressable
              key={route}
              style={styles.linkRow}
              onPress={() => navigation.navigate(route)}
            >
              <Text style={{ color: accent, fontWeight: "800" }}>{label}</Text>
              <Ionicons name="chevron-forward" size={18} color={accent} />
            </Pressable>
          ))}
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          {s.loading ? (
            <View style={styles.loadingRow}>
              <ActivityIndicator color={accent} />
              <Text style={{ color: colors.textDim }}>Searching…</Text>
            </View>
          ) : null}
          {s.error ? <Text style={{ color: colors.danger, padding: 12 }}>{s.error}</Text> : null}
          <FlatList
            data={s.results}
            keyExtractor={(x) => x.id}
            onEndReached={() => void s.loadMore()}
            contentContainerStyle={{ paddingBottom: 40 }}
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
              !s.loading ? (
                <Text style={[styles.empty, { color: colors.textFaint }]}>No results found.</Text>
              ) : null
            }
          />
        </View>
      )}

      <AdvancedFiltersSheet
        visible={filtersOpen}
        selected={draftFilters}
        onToggle={(f) =>
          setDraftFilters((prev) =>
            prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f],
          )
        }
        onReset={() => setDraftFilters([])}
        onApply={() => {
          const current = new Set(s.filters || []);
          (s.filters || []).forEach((f) => {
            if (!draftFilters.includes(f)) s.toggleFilter?.(f);
          });
          draftFilters.forEach((f) => {
            if (!current.has(f)) s.toggleFilter?.(f);
          });
          if (draftFilters.length === 1) s.setFilter(draftFilters[0]);
          if (draftFilters.length === 0) s.setFilter("all");
          setFiltersOpen(false);
          void s.search();
        }}
        onClose={() => setFiltersOpen(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: 20 },
  topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 4 },
  chatFab: {
    width: 42,
    height: 42,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: { marginTop: 10, fontWeight: "800", fontSize: 12, letterSpacing: 1 },
  hero: { fontSize: 34, fontWeight: "900", marginTop: 4, marginBottom: 16 },
  searchRow: { flexDirection: "row", gap: 10, alignItems: "center" },
  searchBox: {
    flex: 1,
    height: 48,
    borderRadius: 18,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  input: { flex: 1, fontSize: 15 },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  tabs: { flexDirection: "row", gap: 8, marginTop: 16, marginBottom: 8 },
  tab: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  body: { flex: 1, marginTop: 12 },
  sectionHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  sectionTitle: { fontSize: 17, fontWeight: "800", marginBottom: 10 },
  recentRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  recentIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  recentText: { flex: 1, fontWeight: "600" },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 4 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 16,
  },
  narrowCard: {
    marginTop: 22,
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  narrowIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  narrowTitle: { color: "#fff", fontWeight: "800", fontSize: 16 },
  narrowSub: { color: "#C7D2FE", marginTop: 3, fontSize: 12, lineHeight: 17 },
  linkRow: {
    marginTop: 14,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  loadingRow: { flexDirection: "row", gap: 8, alignItems: "center", padding: 12 },
  empty: { textAlign: "center", marginTop: 40 },
});
