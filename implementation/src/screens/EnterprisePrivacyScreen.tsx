import React from "react";
import { Switch, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, styles } from "@/shared/Screen";
import { useCapstoneStore } from "@/state/capstoneStore";

type Props = NativeStackScreenProps<RootStackParamList, "EnterprisePrivacy">;

const LABELS: Record<string, string> = {
  lastSeen: "Last seen",
  online: "Online status",
  profilePhoto: "Profile photo",
  about: "About",
  readReceipts: "Read receipts",
  typing: "Typing indicator",
};

export default function EnterprisePrivacyScreen({ navigation }: Props) {
  const privacy = useCapstoneStore((s) => s.privacy);
  const togglePrivacy = useCapstoneStore((s) => s.togglePrivacy);

  return (
    <Screen title="Privacy Controls" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Who can see my info</Text>
        {Object.keys(LABELS).map((key) => (
          <View key={key} style={styles.row}>
            <Text style={styles.label}>{LABELS[key]}</Text>
            <Switch
              value={!!privacy[key]}
              onValueChange={() => togglePrivacy(key)}
              trackColor={{ true: "#00A884" }}
            />
          </View>
        ))}
      </Card>
      <Card>
        <Text style={styles.muted}>
          Toggles persist locally. Map these flags to server privacy settings when the backend is connected.
        </Text>
      </Card>
    </Screen>
  );
}
