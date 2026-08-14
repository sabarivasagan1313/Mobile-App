import React, { useEffect, useState } from "react";
import {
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
import { useSearchStore } from "../state/searchStore";
import { DatePreset } from "../types/search.types";

const DATES: { key: DatePreset; label: string }[] = [
  { key: "any", label: "Any time" },
  { key: "today", label: "Today" },
  { key: "last7", label: "This week" },
  { key: "last30", label: "This month" },
];

const COLORS = ["#7C3AED", "#F97316", "#10B981", "#EF4444", "#3B82F6"];

export default function MessageSearchScreen() {
  const navigation = useNavigation<any>();
  const { colors, isDark } = useAppTheme();
  const {
    query,
    setQuery,
    setFilter,
    setDatePreset,
    datePreset,
    search,
    results,
    initialize,
    loading,
  } = useSearchStore();
  const [sender, setSender] = useState("");
  const [chat, setChat] = useState("");

  useEffect(() => {
    void initialize();
    setFilter("messages");
  }, []);

  useEffect(() => {
    const t = setTimeout(() => void search(), 280);
    return () => clearTimeout(t);
  }, [query, datePreset, sender, chat]);

  const messages = results.filter((r) => r.kind === "messages" || r.kind === "all");
  const soft = isDark ? colors.glass : "#EEF2F7";
  const accent = isDark ? colors.primary : "#7C3AED";

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.bg }]} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={[styles.back, { backgroundColor: soft }]} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </Pressable>
        <View style={{ flex: 1, alignItems: "center" }}>
          <Text style={[styles.eyebrow, { color: colors.textFaint }]}>CONVERSATIONS</Text>
          <Text style={[styles.title, { color: colors.text }]}>Message search</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.searchRow}>
        <View style={[styles.searchBox, { backgroundColor: soft }]}>
          <Ionicons name="search" size={18} color={colors.textFaint} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search message keywords"
            placeholderTextColor={colors.textFaint}
            style={[styles.input, { color: colors.text }]}
          />
        </View>
        <Pressable
          style={[styles.filterBtn, { backgroundColor: soft }]}
          onPress={() => navigation.navigate("GlobalSearch")}
        >
          <Ionicons name="options-outline" size={20} color={colors.textDim} />
        </Pressable>
      </View>

      <View style={styles.metaRow}>
        <View style={[styles.metaChip, { backgroundColor: soft }]}>
          <Ionicons name="person-outline" size={16} color={colors.textDim} />
          <TextInput
            value={sender}
            onChangeText={setSender}
            placeholder="Sender"
            placeholderTextColor={colors.textFaint}
            style={[styles.metaInput, { color: colors.text }]}
          />
        </View>
        <View style={[styles.metaChip, { backgroundColor: soft }]}>
          <Ionicons name="chatbubble-ellipses-outline" size={16} color={colors.textDim} />
          <TextInput
            value={chat}
            onChangeText={setChat}
            placeholder="Chat or group"
            placeholderTextColor={colors.textFaint}
            style={[styles.metaInput, { color: colors.text }]}
          />
        </View>
      </View>

      <Text style={[styles.dateLabel, { color: colors.textFaint }]}>DATE</Text>
      <View style={styles.dates}>
        {DATES.map((d) => {
          const active = datePreset === d.key;
          return (
            <Pressable
              key={d.key}
              onPress={() => setDatePreset(d.key)}
              style={[styles.dateChip, { backgroundColor: active ? accent : soft }]}
            >
              <Text style={{ fontWeight: "700", color: active ? "#fff" : colors.textDim }}>
                {d.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.sectionHead}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent messages</Text>
        <Text style={{ color: colors.textFaint, fontWeight: "600" }}>{messages.length} found</Text>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingBottom: 40 }}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", color: colors.textFaint, marginTop: 40 }}>
            {loading ? "Searching…" : "No messages found."}
          </Text>
        }
        renderItem={({ item, index }) => (
          <Pressable
            style={[styles.card, { borderBottomColor: colors.divider }]}
            onPress={() =>
              navigation.navigate("Chat", {
                chatId: item.chatId,
                messageId: item.messageId,
                highlight: true,
              })
            }
          >
            <View style={[styles.avatar, { backgroundColor: COLORS[index % COLORS.length] }]}>
              <Ionicons name="chatbubble" size={18} color="#fff" />
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.cardTop}>
                <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={{ color: colors.textFaint, fontSize: 12 }}>
                  {new Date(item.timestamp).toLocaleDateString()}
                </Text>
              </View>
              <Text style={{ color: colors.textDim, marginTop: 3, lineHeight: 18 }} numberOfLines={2}>
                {item.text || item.subtitle}
              </Text>
              <Text style={{ color: colors.textFaint, marginTop: 4, fontSize: 12 }}>{item.subtitle}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textFaint} />
          </Pressable>
        )}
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
  title: { fontSize: 20, fontWeight: "900" },
  searchRow: { flexDirection: "row", gap: 10 },
  searchBox: {
    flex: 1,
    height: 48,
    borderRadius: 18,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  input: { flex: 1 },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  metaRow: { flexDirection: "row", gap: 10, marginTop: 12 },
  metaChip: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  metaInput: { flex: 1 },
  dateLabel: {
    marginTop: 16,
    marginBottom: 8,
    fontWeight: "800",
    fontSize: 11,
    letterSpacing: 1,
  },
  dates: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  dateChip: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 16 },
  sectionHead: {
    marginTop: 18,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: { fontSize: 17, fontWeight: "800" },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTop: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
  cardTitle: { flex: 1, fontWeight: "800", fontSize: 15 },
});
