import React, { useState } from "react";
import { Pressable, Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, styles } from "@/shared/Screen";

type Props = NativeStackScreenProps<RootStackParamList, "CallHistory">;

type CallItem = {
  id: string;
  name: string;
  avatar: string;
  kind: "voice" | "video";
  direction: "incoming" | "outgoing" | "missed";
  at: number;
};

const SEED: CallItem[] = [
  {
    id: "c1",
    name: "Priya",
    avatar: "https://i.pravatar.cc/150?img=5",
    kind: "voice",
    direction: "incoming",
    at: Date.now() - 20 * 60 * 1000,
  },
  {
    id: "c2",
    name: "Engineering",
    avatar: "https://i.pravatar.cc/150?img=12",
    kind: "video",
    direction: "outgoing",
    at: Date.now() - 3 * 3600 * 1000,
  },
  {
    id: "c3",
    name: "Arun",
    avatar: "https://i.pravatar.cc/150?img=15",
    kind: "voice",
    direction: "missed",
    at: Date.now() - 86400000,
  },
];

export default function CallHistoryScreen({ navigation }: Props) {
  const [items, setItems] = useState(SEED);

  return (
    <Screen title="Call History" onBack={() => navigation.goBack()}>
      {items.length === 0 ? (
        <Card>
          <Text style={styles.muted}>No calls yet.</Text>
        </Card>
      ) : (
        items.map((c) => (
          <Pressable
            key={c.id}
            onPress={() =>
              navigation.navigate("Call", {
                contactId: c.id,
                contactName: c.name,
                contactAvatar: c.avatar,
                kind: c.kind,
                incoming: c.direction === "incoming",
              })
            }
            onLongPress={() => setItems((list) => list.filter((x) => x.id !== c.id))}
          >
            <Card>
              <Text style={{ fontWeight: "700", fontSize: 16 }}>{c.name}</Text>
              <Text style={styles.muted}>
                {c.direction} {c.kind} · {new Date(c.at).toLocaleString()}
              </Text>
              <Text style={{ color: "#00A884", marginTop: 6, fontWeight: "600" }}>
                Tap to call · Long-press to delete
              </Text>
            </Card>
          </Pressable>
        ))
      )}
    </Screen>
  );
}
