import React, { useMemo } from "react";
import { Pressable, Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, styles } from "@/shared/Screen";
import { generateMessages } from "@/data/messages";
import { chats } from "@/data/chats";

type Props = NativeStackScreenProps<RootStackParamList, "StarredMessages">;

export default function StarredMessagesScreen({ navigation }: Props) {
  const starred = useMemo(() => {
    const list: { id: string; chatId: string; text: string; chatName: string; timestamp: number }[] = [];
    chats.slice(0, 5).forEach((chat) => {
      const msgs = generateMessages(chat.id);
      msgs
        .filter((m) => m.type === "text" && m.text)
        .slice(0, 2)
        .forEach((m) => {
          list.push({
            id: m.id,
            chatId: chat.id,
            text: m.text || "",
            chatName: chat.name,
            timestamp: m.timestamp,
          });
        });
    });
    return list.slice(0, 12);
  }, []);

  return (
    <Screen title="Starred Messages" onBack={() => navigation.goBack()}>
      {starred.length === 0 ? (
        <Card>
          <Text style={styles.muted}>No starred messages yet.</Text>
        </Card>
      ) : (
        starred.map((m) => (
          <Pressable key={m.id} onPress={() => navigation.navigate("Chat", { chatId: m.chatId })}>
            <Card>
              <Text style={{ fontWeight: "700" }}>★ {m.chatName}</Text>
              <Text style={{ marginTop: 6 }}>{m.text}</Text>
              <Text style={[styles.muted, { marginTop: 4, fontSize: 12 }]}>
                {new Date(m.timestamp).toLocaleString()}
              </Text>
            </Card>
          </Pressable>
        ))
      )}
    </Screen>
  );
}
