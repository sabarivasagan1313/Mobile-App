import React, { useEffect } from "react";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import * as Clipboard from "expo-clipboard";
import { useNavigation } from "@react-navigation/native";
import { useAppTheme } from "@/theme/ThemeContext";
import SelectedMessageBar from "../components/SelectedMessageBar";
import { useSearchStore } from "../state/searchStore";

export default function MessageManagementScreen() {
  const { colors } = useAppTheme();
  const navigation = useNavigation<any>();
  const {
    managed,
    selectedIds,
    initialize,
    toggleSelect,
    clearSelection,
    starSelected,
    deleteSelected,
    copySelected,
  } = useSearchStore();

  useEffect(() => {
    void initialize();
  }, [initialize]);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={{ color: colors.primary, fontSize: 28 }}>‹</Text>
        </Pressable>
        <Text style={[styles.title, { color: colors.text }]}>
          {selectedIds.length ? `${selectedIds.length} selected` : "Message management"}
        </Text>
      </View>

      {selectedIds.length > 0 ? (
        <SelectedMessageBar
          count={selectedIds.length}
          onCopy={async () => {
            await Clipboard.setStringAsync(copySelected());
            Alert.alert("Copied");
            clearSelection();
          }}
          onStar={() => starSelected()}
          onDelete={() =>
            Alert.alert("Delete messages", "Choose delete mode", [
              { text: "Cancel", style: "cancel" },
              { text: "Delete for me", onPress: () => deleteSelected("me") },
              {
                text: "Delete for everyone",
                style: "destructive",
                onPress: () => deleteSelected("everyone"),
              },
            ])
          }
          onForward={() => Alert.alert("Forward", "Connect chat picker to forward selected messages.")}
          onClear={clearSelection}
        />
      ) : null}

      <FlatList
        data={managed}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => {
          const selected = selectedIds.includes(item.id);
          return (
            <Pressable
              onPress={() => toggleSelect(item.id)}
              style={[styles.message, selected && { backgroundColor: colors.primarySoft }]}
            >
              <View
                style={[
                  styles.check,
                  {
                    borderColor: colors.primary,
                    backgroundColor: selected ? colors.primary : "transparent",
                  },
                ]}
              >
                {selected ? <Text style={{ color: "#fff", fontSize: 12 }}>✓</Text> : null}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.sender, { color: colors.text }]}>{item.senderName}</Text>
                <Text style={{ color: colors.textDim }} numberOfLines={2}>
                  {item.deleted ? "This message was deleted" : item.text}
                </Text>
                <Text style={{ color: colors.textFaint, fontSize: 10 }}>
                  {new Date(item.timestamp).toLocaleString()}
                  {item.starred ? " · ★" : ""}
                  {item.deletedForEveryone ? " · deleted for everyone" : ""}
                </Text>
              </View>
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", padding: 14, gap: 8 },
  title: { fontSize: 18, fontWeight: "800" },
  message: { flexDirection: "row", padding: 13, alignItems: "center" },
  check: {
    width: 22,
    height: 22,
    borderWidth: 1,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  sender: { fontWeight: "700" },
});
