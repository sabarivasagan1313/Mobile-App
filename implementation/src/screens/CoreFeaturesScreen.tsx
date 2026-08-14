import React, { useState } from "react";
import { Pressable, Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, Field, PrimaryButton, styles } from "@/shared/Screen";

type Props = NativeStackScreenProps<RootStackParamList, "CoreFeatures">;

export default function CoreFeaturesScreen({ navigation }: Props) {
  const [mention, setMention] = useState("");
  const [poll, setPoll] = useState("");
  const [pinned, setPinned] = useState(false);
  const [mentions, setMentions] = useState<string[]>([]);
  const [polls, setPolls] = useState<{ q: string; votes: number }[]>([]);

  return (
    <Screen title="Group Messaging Tools" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Mentions</Text>
        <Field value={mention} onChangeText={setMention} placeholder="@username" />
        <PrimaryButton
          label="Add mention"
          onPress={() => {
            const v = mention.trim().replace(/^@/, "");
            if (!v) return;
            setMentions((m) => [`@${v}`, ...m]);
            setMention("");
          }}
        />
        {mentions.map((m) => (
          <Text key={m} style={{ paddingVertical: 6 }}>
            {m}
          </Text>
        ))}
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Pinned messages</Text>
        <Pressable style={styles.row} onPress={() => setPinned((p) => !p)}>
          <Text style={styles.label}>{pinned ? "Pinned message active" : "No pinned message"}</Text>
          <Text style={{ fontWeight: "800", color: "#00A884" }}>{pinned ? "Unpin" : "Pin"}</Text>
        </Pressable>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Poll messages</Text>
        <Field value={poll} onChangeText={setPoll} placeholder="Poll question" />
        <PrimaryButton
          label="Create poll"
          onPress={() => {
            if (!poll.trim()) return;
            setPolls((p) => [{ q: poll.trim(), votes: 0 }, ...p]);
            setPoll("");
          }}
        />
        {polls.map((p, i) => (
          <Pressable
            key={`${p.q}-${i}`}
            style={styles.row}
            onPress={() =>
              setPolls((list) =>
                list.map((item, idx) => (idx === i ? { ...item, votes: item.votes + 1 } : item)),
              )
            }
          >
            <Text style={{ flex: 1 }}>📊 {p.q}</Text>
            <Text style={{ fontWeight: "700" }}>{p.votes} votes</Text>
          </Pressable>
        ))}
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Group limits</Text>
        <Text style={styles.muted}>
          Dummy capacity: 1024 members · multiple admins. Media, voice, reply, forward and reaction modules
          from earlier tasks remain available.
        </Text>
      </Card>
    </Screen>
  );
}
