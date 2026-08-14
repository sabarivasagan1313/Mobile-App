import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, Field, PrimaryButton, styles } from "@/shared/Screen";
import { useSearchStore } from "@/features/search/state/searchStore";

type Props = NativeStackScreenProps<RootStackParamList, "AdvancedSearch">;

const FILTERS = ["all", "messages", "contacts", "channels", "media", "links"] as const;

export default function AdvancedSearchScreen({ navigation }: Props) {
  const { query, setQuery, filter, setFilter, search, results, loading, clearRecent, recent } = useSearchStore();
  const [sender, setSender] = useState("");
  const [fromDate, setFromDate] = useState("");

  return (
    <Screen title="Advanced Search" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Enterprise query</Text>
        <Field value={query} onChangeText={setQuery} placeholder="Search messages, contacts, channels..." />
        <Field value={sender} onChangeText={setSender} placeholder="Sender filter (optional)" />
        <Field value={fromDate} onChangeText={setFromDate} placeholder="From date YYYY-MM-DD (optional)" />
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginVertical: 8 }}>
          {FILTERS.map((f) => (
            <Pressable
              key={f}
              onPress={() => setFilter(f as any)}
              style={{
                paddingHorizontal: 12,
                paddingVertical: 8,
                borderRadius: 16,
                backgroundColor: filter === f ? "#00A884" : "#E9F7F3",
              }}
            >
              <Text style={{ color: filter === f ? "#fff" : "#008f72", fontWeight: "700", fontSize: 12 }}>
                {f}
              </Text>
            </Pressable>
          ))}
        </View>
        <PrimaryButton
          label={loading ? "Searching..." : "Run search"}
          onPress={async () => {
            await search();
          }}
        />
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Results ({results.length})</Text>
        {results.length === 0 ? (
          <Text style={styles.muted}>No results yet. Try a keyword from your chats or channels.</Text>
        ) : (
          results.slice(0, 40).map((r) => (
            <Pressable
              key={r.id}
              style={styles.row}
              onPress={() => navigation.navigate("SearchResults", { resultId: r.id })}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: "700" }}>{r.title}</Text>
                <Text style={styles.muted} numberOfLines={2}>
                  {r.subtitle || r.text}
                </Text>
              </View>
              <Text style={styles.muted}>{r.kind}</Text>
            </Pressable>
          ))
        )}
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Recent searches</Text>
        {recent.map((q) => (
          <Pressable
            key={q}
            style={styles.row}
            onPress={() => {
              setQuery(q);
              void search();
            }}
          >
            <Text>{q}</Text>
          </Pressable>
        ))}
        <PrimaryButton label="Clear history" danger onPress={() => void clearRecent()} />
      </Card>
    </Screen>
  );
}
