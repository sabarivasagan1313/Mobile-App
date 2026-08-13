import React, { useMemo } from "react";
import { Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, styles } from "@/shared/Screen";
import { useChatsStore } from "@/state/chatsStore";
import { useMessagesStore } from "@/state/messagesStore";
import { useUpdatesStore } from "@/features/updates/state/updatesStore";
import { useCapstoneStore } from "@/state/capstoneStore";
import { chats as seedChats } from "@/data/chats";

type Props = NativeStackScreenProps<RootStackParamList, "AnalyticsDashboard">;

export default function AnalyticsDashboardScreen({ navigation }: Props) {
  const storeChats = useChatsStore((s) => s.chats);
  const messages = useMessagesStore((s) => s.byChat);
  const channels = useUpdatesStore((s) => s.channels);
  const tasks = useCapstoneStore((s) => s.tasks);
  const audit = useCapstoneStore((s) => s.audit);

  const chatCount = storeChats?.length || seedChats.length;
  const messageCount = useMemo(
    () => Object.values(messages).reduce((sum, list) => sum + (list?.length ?? 0), 0),
    [messages],
  );

  const metrics = [
    { label: "Chats", value: String(chatCount) },
    { label: "Messages (local)", value: String(messageCount) },
    { label: "Channels", value: String(channels.length) },
    { label: "Open tasks", value: String(tasks.filter((t) => !t.done).length) },
    { label: "Audit events", value: String(audit.length) },
    { label: "Following channels", value: String(channels.filter((c) => c.isFollowing).length) },
  ];

  return (
    <Screen title="Analytics" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Local engagement snapshot</Text>
        <Text style={styles.muted}>Computed from in-app stores (no external analytics SDK required).</Text>
      </Card>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
        {metrics.map((m) => (
          <Card key={m.label} style={{ width: "47%", marginBottom: 0 }}>
            <Text style={{ fontSize: 22, fontWeight: "800", color: "#00A884" }}>{m.value}</Text>
            <Text style={styles.muted}>{m.label}</Text>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
