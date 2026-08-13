import React, { useState } from "react";
import { Alert, Pressable, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Screen, Card, Field, PrimaryButton, styles } from "@/shared/Screen";
import { useUpdatesStore } from "../state/updatesStore";
import { contacts } from "@/data/contacts";

export default function BroadcastListScreen() {
  const navigation = useNavigation<any>();
  const {
    broadcasts,
    createBroadcast,
    updateBroadcast,
    deleteBroadcast,
    sendBroadcastMessage,
  } = useUpdatesStore();
  const [name, setName] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [activeId, setActiveId] = useState<string | null>(broadcasts[0]?.id ?? null);
  const [rename, setRename] = useState("");

  const toggleContact = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <Screen title="Broadcast Lists" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Create list</Text>
        <Field value={name} onChangeText={setName} placeholder="List name" />
        <Text style={[styles.muted, { marginBottom: 6 }]}>Select contacts</Text>
        {contacts.slice(0, 8).map((c: any) => (
          <Pressable key={c.id} style={styles.row} onPress={() => toggleContact(c.id)}>
            <Text style={styles.label}>{c.name}</Text>
            <Text>{selected.includes(c.id) ? "✓" : "○"}</Text>
          </Pressable>
        ))}
        <PrimaryButton
          label="Create broadcast list"
          onPress={() => {
            if (!name.trim() || selected.length === 0) {
              Alert.alert("Missing data", "Name and at least one contact required.");
              return;
            }
            void createBroadcast(name.trim(), selected);
            setName("");
            setSelected([]);
          }}
        />
      </Card>

      {broadcasts.map((b) => (
        <Card key={b.id}>
          <Pressable onPress={() => setActiveId(b.id)}>
            <Text style={{ fontWeight: "800", fontSize: 16 }}>{b.name}</Text>
            <Text style={styles.muted}>
              {b.contactIds.length} contacts
              {b.lastMessage ? ` · Last: ${b.lastMessage}` : ""}
            </Text>
          </Pressable>
          {activeId === b.id ? (
            <>
              <Field value={rename} onChangeText={setRename} placeholder="Rename list" />
              <PrimaryButton
                label="Rename"
                onPress={() => {
                  if (!rename.trim()) return;
                  void updateBroadcast(b.id, { name: rename.trim() });
                  setRename("");
                }}
              />
              <Field value={message} onChangeText={setMessage} placeholder="Broadcast message" multiline />
              <PrimaryButton
                label="Send broadcast"
                onPress={() => {
                  if (!message.trim()) return;
                  void sendBroadcastMessage(b.id, message);
                  setMessage("");
                  Alert.alert(
                    "Sent",
                    "Broadcast recorded. In production this fans out into recipient chats.",
                  );
                }}
              />
              <PrimaryButton
                label="Delete list"
                danger
                onPress={() =>
                  Alert.alert("Delete list?", b.name, [
                    { text: "Cancel", style: "cancel" },
                    { text: "Delete", style: "destructive", onPress: () => void deleteBroadcast(b.id) },
                  ])
                }
              />
            </>
          ) : null}
        </Card>
      ))}
    </Screen>
  );
}
