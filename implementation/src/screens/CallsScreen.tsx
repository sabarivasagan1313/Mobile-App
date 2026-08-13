import React from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { contacts } from "@/data/contacts";
import { useAppTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme/theme";

const CALL_TYPES = ["incoming", "outgoing", "missed"] as const;

const CallsScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const calls = contacts.map((c, i) => ({
    ...c,
    type: CALL_TYPES[i % CALL_TYPES.length],
    isVideo: i % 3 === 0,
    time: i % 2 === 0 ? "Today, 4:32 PM" : "Yesterday, 11:05 AM",
  }));

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={["top"]}
    >
      <View style={[styles.header, { backgroundColor: colors.headerBg }]}>
        <Text style={styles.title}>Calls</Text>
      </View>
      <FlatList
        data={calls}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text
                style={[
                  styles.name,
                  {
                    color: item.type === "missed" ? colors.danger : colors.text,
                  },
                ]}
              >
                {item.name}
              </Text>
              <View style={styles.metaRow}>
                <Ionicons
                  name={
                    item.type === "missed"
                      ? "call-outline"
                      : item.type === "incoming"
                        ? "arrow-down"
                        : "arrow-up"
                  }
                  size={13}
                  color={
                    item.type === "missed" ? colors.danger : colors.primary
                  }
                />
                <Text style={[styles.meta, { color: colors.textDim }]}>
                  {item.time}
                </Text>
              </View>
            </View>
            <Ionicons
              name={item.isVideo ? "videocam-outline" : "call-outline"}
              size={20}
              color={colors.primary}
            />
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 16, paddingVertical: 14 },
  title: { ...typography.h1, color: "#fff" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  name: { ...typography.bodyMedium },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 3 },
  meta: { ...typography.caption },
});

export default CallsScreen;
