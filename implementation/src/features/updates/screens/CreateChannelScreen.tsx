import React, { useState } from "react";
import { Alert, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Screen, Card, Field, PrimaryButton, styles } from "@/shared/Screen";
import { useUpdatesStore } from "../state/updatesStore";

export default function CreateChannelScreen() {
  const navigation = useNavigation<any>();
  const createChannel = useUpdatesStore((s) => s.createChannel);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [description, setDescription] = useState("");
  const [avatar, setAvatar] = useState("https://i.pravatar.cc/150?img=18");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!name.trim() || !username.trim()) {
      Alert.alert("Missing fields", "Name and username are required.");
      return;
    }
    setBusy(true);
    try {
      const channel = await createChannel({
        name: name.trim(),
        username: username.trim(),
        description: description.trim() || "New channel",
        avatar,
      });
      navigation.replace("ChannelAdmin", { channelId: channel.id });
    } catch (e: any) {
      Alert.alert("Error", e?.message || "Could not create channel");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen title="Create Channel" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Channel details</Text>
        <Field value={name} onChangeText={setName} placeholder="Channel name" />
        <Field value={username} onChangeText={setUsername} placeholder="Username (without @)" />
        <Field value={description} onChangeText={setDescription} placeholder="Description" multiline />
        <Field value={avatar} onChangeText={setAvatar} placeholder="Avatar URL" />
        <PrimaryButton label={busy ? "Creating…" : "Create channel"} onPress={() => void submit()} />
      </Card>
    </Screen>
  );
}
