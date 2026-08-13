import React, { useMemo, useState } from "react";
import { Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, Field, PrimaryButton, styles } from "@/shared/Screen";
import { detectLanguage, smartReplies, summarize, translate, spamScore } from "@/features/ai/aiService";

type Props = NativeStackScreenProps<RootStackParamList, "AIWorkspace">;

export default function AIWorkspaceScreen({ navigation }: Props) {
  const [input, setInput] = useState("Can we reschedule the release meeting to Friday?");
  const language = useMemo(() => detectLanguage(input), [input]);
  const replies = useMemo(() => smartReplies(input), [input]);
  const summary = useMemo(() => summarize(input), [input]);
  const spam = useMemo(() => spamScore(input), [input]);
  const [translated, setTranslated] = useState("");

  return (
    <Screen title="AI Workspace" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Input message</Text>
        <Field value={input} onChangeText={setInput} placeholder="Paste a chat message" multiline />
        <Text style={styles.muted}>Detected language: {language}</Text>
        <Text style={styles.muted}>Spam score: {(spam * 100).toFixed(0)}%</Text>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Smart replies</Text>
        {replies.map((r) => (
          <Text key={r} style={{ paddingVertical: 6 }}>
            💬 {r}
          </Text>
        ))}
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Summary</Text>
        <Text style={styles.muted}>{summary || "Add more text to summarize."}</Text>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Translation adapter</Text>
        <PrimaryButton
          label="Translate to Spanish (demo)"
          onPress={() => setTranslated(translate(input, "es"))}
        />
        {translated ? <Text style={{ marginTop: 10 }}>{translated}</Text> : null}
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Production note</Text>
        <Text style={styles.muted}>
          Hooks are ready for a real LLM / speech provider. Current helpers run fully on-device with deterministic heuristics.
        </Text>
      </Card>
    </Screen>
  );
}
