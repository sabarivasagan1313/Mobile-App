import React, { useEffect, useMemo } from "react";
import { Dimensions, FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAppTheme } from "@/theme/ThemeContext";
import { useSearchStore } from "../state/searchStore";

const size = (Dimensions.get("window").width - 48) / 3;

export default function MediaSearchScreen() {
  const { colors } = useAppTheme();
  const navigation = useNavigation<any>();
  const { results, initialize, setFilter, setQuery, search } = useSearchStore();

  useEffect(() => {
    void initialize();
    setFilter("photos");
    setQuery("a");
    void search();
  }, []);

  const media = useMemo(
    () => results.filter((r) => ["photos", "videos", "documents", "audio", "links"].includes(r.kind)),
    [results],
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={{ color: colors.primary, fontSize: 28 }}>‹</Text>
        </Pressable>
        <Text style={[styles.title, { color: colors.text }]}>Media</Text>
      </View>
      <FlatList
        data={media}
        keyExtractor={(i) => i.id}
        numColumns={3}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={
          <Text style={{ color: colors.textDim, textAlign: "center", marginTop: 40 }}>No media found.</Text>
        }
        renderItem={({ item }) =>
          item.mediaUri ? (
            <Pressable
              onPress={() =>
                navigation.navigate("MediaViewer", { uri: item.mediaUri!, kind: "image", name: item.title })
              }
              style={styles.cell}
            >
              <Image source={{ uri: item.mediaUri }} style={styles.image} />
            </Pressable>
          ) : (
            <View style={[styles.cell, styles.doc, { backgroundColor: colors.bgElevated }]}>
              <Text style={{ color: colors.text, fontWeight: "700" }} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={{ color: colors.textDim, fontSize: 11 }}>{item.kind}</Text>
            </View>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", padding: 12, gap: 8 },
  title: { fontSize: 20, fontWeight: "800" },
  cell: { width: size, height: size, margin: 4, borderRadius: 8, overflow: "hidden" },
  image: { width: "100%", height: "100%" },
  doc: { padding: 8, justifyContent: "center" },
});
