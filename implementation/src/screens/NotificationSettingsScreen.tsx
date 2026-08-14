import React, { useState } from "react";
import { Switch, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, styles } from "@/shared/Screen";

type Props = NativeStackScreenProps<RootStackParamList, "NotificationSettings">;

export default function NotificationSettingsScreen({ navigation }: Props) {
  const [message, setMessage] = useState(true);
  const [groups, setGroups] = useState(true);
  const [calls, setCalls] = useState(true);
  const [status, setStatus] = useState(false);
  const [preview, setPreview] = useState(true);

  const rows: [string, boolean, (v: boolean) => void][] = [
    ["Message notifications", message, setMessage],
    ["Group notifications", groups, setGroups],
    ["Call notifications", calls, setCalls],
    ["Status notifications", status, setStatus],
    ["Show message preview", preview, setPreview],
  ];

  return (
    <Screen title="Notifications" onBack={() => navigation.goBack()}>
      <Card>
        {rows.map(([label, value, setter]) => (
          <View key={label} style={styles.row}>
            <Text style={styles.label}>{label}</Text>
            <Switch value={value} onValueChange={setter} trackColor={{ true: "#00A884" }} />
          </View>
        ))}
      </Card>
      <Card>
        <Text style={styles.muted}>
          Local toggles only. Push delivery needs FCM/APNs credentials through `src/notifications/notificationService.ts`.
        </Text>
      </Card>
    </Screen>
  );
}
