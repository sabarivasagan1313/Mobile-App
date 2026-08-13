import React from "react";
import { Image, Text } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Screen, Card, PrimaryButton, styles } from "@/shared/Screen";
import { useUpdatesStore } from "../state/updatesStore";

export default function ChannelInfoScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const channelId = route.params?.channelId as string;
  const { channels, follow, unfollow, toggleMute } = useUpdatesStore();
  const channel = channels.find((c) => c.id === channelId);

  if (!channel) {
    return (
      <Screen title="Channel info" onBack={() => navigation.goBack()}>
        <Text>Channel not found.</Text>
      </Screen>
    );
  }

  return (
    <Screen title="Channel info" onBack={() => navigation.goBack()}>
      <Card>
        <Image
          source={{ uri: channel.avatar }}
          style={{ width: 88, height: 88, borderRadius: 44, alignSelf: "center" }}
        />
        <Text style={{ textAlign: "center", fontSize: 20, fontWeight: "800", marginTop: 10 }}>
          {channel.name} {channel.verified ? "✓" : ""}
        </Text>
        <Text style={[styles.muted, { textAlign: "center" }]}>@{channel.username}</Text>
        <Text style={[styles.muted, { textAlign: "center", marginTop: 8 }]}>{channel.description}</Text>
        <Text style={[styles.muted, { textAlign: "center", marginTop: 8 }]}>
          {channel.followers.toLocaleString()} followers
        </Text>
      </Card>
      <PrimaryButton
        label={channel.isFollowing ? "Unfollow" : "Follow"}
        onPress={() => void (channel.isFollowing ? unfollow(channelId) : follow(channelId))}
      />
      <PrimaryButton
        label={channel.isMuted ? "Unmute notifications" : "Mute notifications"}
        onPress={() => void toggleMute(channelId)}
      />
      {channel.isAdmin ? (
        <PrimaryButton label="Admin tools" onPress={() => navigation.navigate("ChannelAdmin", { channelId })} />
      ) : null}
    </Screen>
  );
}
