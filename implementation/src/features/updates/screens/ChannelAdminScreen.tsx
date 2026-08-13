import React, { useState } from "react";
import { Alert, Image, Pressable, Text, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Screen, Card, Field, PrimaryButton, styles } from "@/shared/Screen";
import { useUpdatesStore } from "../state/updatesStore";

export default function ChannelAdminScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const channelId = route.params?.channelId as string;
  const { channels, updateChannel, deleteChannel, publishUpdate, addAdmin, removeAdmin } =
    useUpdatesStore();
  const channel = channels.find((c) => c.id === channelId);
  const [name, setName] = useState(channel?.name ?? "");
  const [description, setDescription] = useState(channel?.description ?? "");
  const [avatar, setAvatar] = useState(channel?.avatar ?? "");
  const [updateText, setUpdateText] = useState("");
  const [adminId, setAdminId] = useState("");

  if (!channel) {
    return (
      <Screen title="Channel Admin">
        <Text>Channel not found.</Text>
      </Screen>
    );
  }

  if (!channel.isAdmin) {
    return (
      <Screen title="Channel Admin" onBack={() => navigation.goBack()}>
        <Card>
          <Text style={styles.muted}>Only authorized admins can manage this channel.</Text>
        </Card>
      </Screen>
    );
  }

  return (
    <Screen title="Channel Admin" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Edit channel</Text>
        <Image source={{ uri: avatar }} style={{ width: 72, height: 72, borderRadius: 36, marginBottom: 8 }} />
        <Field value={name} onChangeText={setName} placeholder="Channel name" />
        <Field value={description} onChangeText={setDescription} placeholder="Description" multiline />
        <Field value={avatar} onChangeText={setAvatar} placeholder="Avatar image URL" />
        <PrimaryButton
          label="Save changes"
          onPress={() =>
            void updateChannel(channelId, { name: name.trim(), description: description.trim(), avatar })
          }
        />
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Publish update</Text>
        <Field value={updateText} onChangeText={setUpdateText} placeholder="Write an update" multiline />
        <PrimaryButton
          label="Publish text update"
          onPress={async () => {
            if (!updateText.trim()) return;
            await publishUpdate(channelId, { type: "text", text: updateText.trim() });
            setUpdateText("");
            Alert.alert("Published", "Update is live on the channel.");
          }}
        />
        <PrimaryButton
          label="Publish image update"
          onPress={async () => {
            await publishUpdate(channelId, {
              type: "image",
              text: updateText.trim() || "Photo update",
              mediaUri: `https://picsum.photos/seed/${Date.now()}/800/600`,
            });
            setUpdateText("");
          }}
        />
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Admins</Text>
        {channel.adminIds.map((id) => (
          <View key={id} style={styles.row}>
            <Text style={styles.label}>{id === "me" ? "You" : id}</Text>
            {id !== "me" ? (
              <Pressable onPress={() => void removeAdmin(channelId, id)}>
                <Text style={{ color: "#E5484D", fontWeight: "700" }}>Remove</Text>
              </Pressable>
            ) : null}
          </View>
        ))}
        <Field value={adminId} onChangeText={setAdminId} placeholder="User id to add as admin" />
        <PrimaryButton
          label="Add admin"
          onPress={() => {
            if (!adminId.trim()) return;
            void addAdmin(channelId, adminId.trim());
            setAdminId("");
          }}
        />
      </Card>

      <PrimaryButton
        label="Delete channel"
        danger
        onPress={() =>
          Alert.alert("Delete channel", "This cannot be undone.", [
            { text: "Cancel", style: "cancel" },
            {
              text: "Delete",
              style: "destructive",
              onPress: async () => {
                await deleteChannel(channelId);
                navigation.navigate("MainTabs", { screen: "Updates" } as never);
              },
            },
          ])
        }
      />
    </Screen>
  );
}
