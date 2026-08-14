import React, { useEffect, useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useAppTheme } from "@/theme/ThemeContext";
import ChannelItem from "../components/ChannelItem";
import { useUpdatesStore } from "../state/updatesStore";

function useDebounced(value: string, ms = 300) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

export default function ChannelSearchScreen() {
  const navigation = useNavigation<any>();
  const { colors } = useAppTheme();
  const { recentSearches, addSearch, clearSearches, searchChannels } = useUpdatesStore();
  const [query, setQuery] = useState("");
  const debounced = useDebounced(query, 280);
  const results = useMemo(() => searchChannels(debounced), [debounced, searchChannels]);

  useEffect(() => {
    if (debounced.trim().length >= 2) void addSearch(debounced);
  }, [debounced, addSearch]);

  const suggestions = useMemo(() => {
    const fromChannels = searchChannels("").slice(0, 5).map((c) => c.name);
    return Array.from(new Set([...recentSearches, ...fromChannels])).slice(0, 8);
  }, [recentSearches, searchChannels]);

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.bg }]} edges={["top"]}>
      <View style={styles.top}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={{ color: colors.primary, fontSize: 28 }}>‹</Text>
        </Pressable>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search channels, @username, description"
          placeholderTextColor={colors.textFaint}
          style={[styles.input, { color: colors.text, borderColor: colors.divider, backgroundColor: colors.bgElevated }]}
          autoFocus
        />
      </View>

      {!query ? (
        <View style={{ padding: 16 }}>
          <Text style={{ color: colors.text, fontWeight: "800", marginBottom: 8 }}>Suggestions</Text>
          {suggestions.map((s) => (
            <Pressable key={s} onPress={() => setQuery(s)}>
              <Text style={{ color: colors.textDim, paddingVertical: 8 }}>{s}</Text>
            </Pressable>
          ))}
          {recentSearches.length > 0 ? (
            <Pressable onPress={() => void clearSearches()}>
              <Text style={{ color: colors.primary, marginTop: 12, fontWeight: "700" }}>Clear history</Text>
            </Pressable>
          ) : null}
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(c) => c.id}
          renderItem={({ item }) => (
            <ChannelItem item={item} onPress={() => navigation.navigate("Channel", { channelId: item.id })} />
          )}
          ListEmptyComponent={
            <Text style={{ color: colors.textDim, textAlign: "center", marginTop: 40 }}>No channels found.</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 10, gap: 8 },
  input: { flex: 1, borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 },
});
