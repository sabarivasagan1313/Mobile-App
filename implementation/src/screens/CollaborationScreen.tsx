import React, { useState } from "react";
import { Pressable, Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, Field, PrimaryButton, styles } from "@/shared/Screen";
import { useCapstoneStore } from "@/state/capstoneStore";

type Props = NativeStackScreenProps<RootStackParamList, "Collaboration">;

export default function CollaborationScreen({ navigation }: Props) {
  const [task, setTask] = useState("");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [eventTitle, setEventTitle] = useState("");
  const store = useCapstoneStore();

  return (
    <Screen title="Group Collaboration" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Task assignment</Text>
        <Field value={task} onChangeText={setTask} placeholder="Task title" />
        <PrimaryButton
          label="Assign task to Priya"
          onPress={() => {
            if (!task.trim()) return;
            store.addTask(task.trim(), "Priya");
            setTask("");
          }}
        />
        {store.tasks.map((t) => (
          <Pressable key={t.id} onPress={() => store.toggleTask(t.id)} style={styles.row}>
            <Text
              style={{
                flex: 1,
                textDecorationLine: t.done ? "line-through" : "none",
                color: t.done ? "#8FA39D" : "#101B18",
              }}
            >
              {t.title} · {t.assignee}
            </Text>
            <Text>{t.done ? "✓" : "○"}</Text>
          </Pressable>
        ))}
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Shared notes</Text>
        <Field value={noteTitle} onChangeText={setNoteTitle} placeholder="Note title" />
        <Field value={noteBody} onChangeText={setNoteBody} placeholder="Note body" multiline />
        <PrimaryButton
          label="Save note"
          onPress={() => {
            if (!noteTitle.trim()) return;
            store.addNote(noteTitle.trim(), noteBody.trim() || "Empty note");
            setNoteTitle("");
            setNoteBody("");
          }}
        />
        {store.notes.map((n) => (
          <Card key={n.id} style={{ backgroundColor: "#FAFCFA", marginBottom: 8 }}>
            <Text style={{ fontWeight: "700" }}>{n.title}</Text>
            <Text style={styles.muted}>{n.body}</Text>
            <Text style={[styles.muted, { fontSize: 12, marginTop: 4 }]}>
              Updated {new Date(n.updatedAt).toLocaleString()}
            </Text>
          </Card>
        ))}
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Calendar events</Text>
        <Field value={eventTitle} onChangeText={setEventTitle} placeholder="Event title" />
        <PrimaryButton
          label="Add event (Tomorrow 10:00 AM)"
          onPress={() => {
            if (!eventTitle.trim()) return;
            store.addEvent(eventTitle.trim(), "Tomorrow · 10:00 AM");
            setEventTitle("");
          }}
        />
        {store.events.map((e) => (
          <Text key={e.id} style={{ paddingVertical: 8 }}>
            📅 {e.title} · {e.date}
            {e.reminder ? " · reminder on" : ""}
          </Text>
        ))}
      </Card>
    </Screen>
  );
}
