import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStackParamList } from "@/types";
import { useAppTheme } from "@/theme/ThemeContext";

type Props = NativeStackScreenProps<RootStackParamList, "Settings">;

const ITEMS: { label: string; target: keyof RootStackParamList; subtitle?: string }[] = [
  { label: "Notifications", target: "NotificationSettings" },
  { label: "Storage & Data", target: "Storage" },
  { label: "Starred messages", target: "StarredMessages" },
  { label: "Call history", target: "CallHistory" },
  { label: "Privacy", target: "EnterprisePrivacy" },
  { label: "Accessibility", target: "Accessibility" },
  { label: "Backup & sync", target: "BackupSync" },
  { label: "Security", target: "SecurityCompliance" },
];

export default function SettingsScreen({ navigation }: Props) {
  const { isDark, toggleTheme, colors } = useAppTheme();

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.bg }]} edges={["top"]}>
      <Text style={[styles.title, { color: colors.text }]}>Settings</Text>

      <Pressable
        style={[styles.search, { backgroundColor: colors.primarySoft }]}
        onPress={() => navigation.navigate("GlobalSearch")}
      >
        <Text style={[styles.searchText, { color: colors.primary }]}>🔎 Global Search</Text>
      </Pressable>

      <Pressable
        style={styles.enterprise}
        onPress={() => navigation.navigate("CapstoneDashboard")}
      >
        <Text style={styles.enterpriseTitle}>Enterprise Collaboration</Text>
        <Text style={styles.enterpriseSub}>AI · Admin · Groups · Security · Analytics</Text>
      </Pressable>

      <Pressable
        style={[styles.row, { borderBottomColor: colors.divider }]}
        onPress={toggleTheme}
      >
        <Text style={[styles.text, { color: colors.text }]}>Theme</Text>
        <Text style={{ color: colors.textDim }}>{isDark ? "Dark" : "Light"} ›</Text>
      </Pressable>

      {ITEMS.map((item) => (
        <Pressable
          key={item.label}
          style={[styles.row, { borderBottomColor: colors.divider }]}
          onPress={() => navigation.navigate(item.target as never)}
        >
          <View>
            <Text style={[styles.text, { color: colors.text }]}>{item.label}</Text>
            {item.subtitle ? (
              <Text style={{ color: colors.textDim, fontSize: 12 }}>{item.subtitle}</Text>
            ) : null}
          </View>
          <Text style={{ color: colors.textDim }}>›</Text>
        </Pressable>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, padding: 20 },
  search: { padding: 12, borderRadius: 10, marginBottom: 12 },
  searchText: { fontWeight: "700" },
  title: { fontSize: 24, fontWeight: "700", marginTop: 8, marginBottom: 16 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  text: { fontSize: 16 },
  enterprise: {
    backgroundColor: "#00A884",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  enterpriseTitle: { color: "#fff", fontWeight: "800", fontSize: 16 },
  enterpriseSub: { color: "#e9fff9", marginTop: 3 },
});
