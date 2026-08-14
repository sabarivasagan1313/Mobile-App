import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme/theme";

const CommunitiesScreen: React.FC = () => {
  const { colors } = useAppTheme();
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={["top"]}
    >
      <View style={[styles.header, { backgroundColor: colors.headerBg }]}>
        <Text style={styles.title}>Communities</Text>
      </View>
      <View style={styles.empty}>
        <View
          style={[styles.iconWrap, { backgroundColor: colors.primarySoft }]}
        >
          <Ionicons
            name="people-circle-outline"
            size={40}
            color={colors.primary}
          />
        </View>
        <Text style={[styles.emptyTitle, { color: colors.text }]}>
          Stay connected with a community
        </Text>
        <Text style={[styles.emptyText, { color: colors.textDim }]}>
          Communities bring group chats together and make it easy to get
          relevant information.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 16, paddingVertical: 14 },
  title: { ...typography.h1, color: "#fff" },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 10,
  },
  iconWrap: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  emptyTitle: { ...typography.h2, textAlign: "center" },
  emptyText: { ...typography.body, textAlign: "center" },
});

export default CommunitiesScreen;
