import React, { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, styles as base } from "@/shared/Screen";
import { useCapstoneStore } from "@/state/capstoneStore";

type Props = NativeStackScreenProps<RootStackParamList, "CapstoneDashboard">;

const MODULES: { label: string; subtitle: string; target: keyof RootStackParamList }[] = [
  { label: "Multi-device & sessions", subtitle: "Trusted devices and active sessions", target: "Devices" },
  { label: "Groups & communities", subtitle: "Enterprise groups and announcements", target: "EnterpriseGroups" },
  { label: "Collaboration tools", subtitle: "Tasks, notes and calendar", target: "Collaboration" },
  { label: "Group messaging tools", subtitle: "Mentions, polls and pins", target: "CoreFeatures" },
  { label: "AI workspace", subtitle: "Smart replies, summary and translation", target: "AIWorkspace" },
  { label: "Admin dashboard", subtitle: "RBAC, audit log and user actions", target: "AdminDashboard" },
  { label: "Advanced search", subtitle: "Enterprise-wide query filters", target: "AdvancedSearch" },
  { label: "File management", subtitle: "Versions, duplicates and storage", target: "FileManagement" },
  { label: "Security & compliance", subtitle: "Encryption, retention and audit", target: "SecurityCompliance" },
  { label: "Accessibility", subtitle: "Contrast, motion and screen reader", target: "Accessibility" },
  { label: "Analytics", subtitle: "Usage metrics and engagement", target: "AnalyticsDashboard" },
  { label: "Profile & QR", subtitle: "Enterprise identity profile", target: "EnterpriseProfile" },
  { label: "Backup & synchronization", subtitle: "Wi-Fi backup and restore", target: "BackupSync" },
  { label: "Privacy controls", subtitle: "Last seen, receipts and typing", target: "EnterprisePrivacy" },
];

export default function CapstoneDashboardScreen({ navigation }: Props) {
  const hydrate = useCapstoneStore((s) => s.hydrate);
  const groups = useCapstoneStore((s) => s.groups);
  const devices = useCapstoneStore((s) => s.devices);
  const tasks = useCapstoneStore((s) => s.tasks);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <Screen title="Enterprise Workspace" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={base.hero}>WhatsApp Clone · Enterprise</Text>
        <Text style={base.muted}>
          Capstone modules for groups, security, AI and admin controls. Data persists locally via AsyncStorage.
        </Text>
        <View style={s.stats}>
          <Text style={s.stat}>{devices.length} devices</Text>
          <Text style={s.stat}>{groups.length} groups</Text>
          <Text style={s.stat}>{tasks.filter((t) => !t.done).length} open tasks</Text>
        </View>
      </Card>

      {MODULES.map((m) => (
        <Pressable
          key={m.target}
          style={({ pressed }) => [s.item, pressed && { opacity: 0.85 }]}
          onPress={() => navigation.navigate(m.target as never)}
        >
          <View style={{ flex: 1 }}>
            <Text style={s.label}>{m.label}</Text>
            <Text style={base.muted}>{m.subtitle}</Text>
          </View>
          <Text style={s.arrow}>›</Text>
        </Pressable>
      ))}
    </Screen>
  );
}

const s = StyleSheet.create({
  stats: { flexDirection: "row", gap: 12, marginTop: 14 },
  stat: {
    backgroundColor: "#E9F7F3",
    color: "#008f72",
    fontWeight: "700",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    overflow: "hidden",
    fontSize: 12,
  },
  item: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: { fontSize: 16, fontWeight: "700", color: "#101B18", marginBottom: 3 },
  arrow: { fontSize: 28, color: "#00A884", marginLeft: 8 },
});
