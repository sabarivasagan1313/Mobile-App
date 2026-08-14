import React, { useEffect } from "react";
import { Alert, Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { useCapstoneStore } from "@/state/capstoneStore";
import { Screen, Card, PrimaryButton, styles } from "@/shared/Screen";

type Props = NativeStackScreenProps<RootStackParamList, "Devices">;

export default function DevicesScreen({ navigation }: Props) {
  const { devices, revokeDevice, trustDevice, hydrate, addAudit } = useCapstoneStore();

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <Screen title="Devices & Sessions" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Multi-device synchronization</Text>
        <Text style={styles.muted}>
          Sessions are persisted locally. Connect Socket.IO for live multi-device sync in production.
        </Text>
      </Card>

      {devices.map((d) => (
        <Card key={d.id}>
          <Text style={{ fontSize: 17, fontWeight: "700", color: "#101B18" }}>
            {d.name}
            {d.current ? " · Current" : ""}
          </Text>
          <Text style={styles.muted}>
            {d.platform} · Last active {new Date(d.lastActive).toLocaleString()}
          </Text>
          <Text style={{ marginTop: 8, fontWeight: "600" }}>Status: {d.status}</Text>

          {!d.current && d.status !== "revoked" ? (
            <PrimaryButton
              label="Logout device"
              danger
              onPress={() =>
                Alert.alert("Logout device", `Remove session on ${d.name}?`, [
                  { text: "Cancel", style: "cancel" },
                  {
                    text: "Logout",
                    style: "destructive",
                    onPress: () => {
                      revokeDevice(d.id);
                      addAudit(`Revoked device ${d.name}`);
                    },
                  },
                ])
              }
            />
          ) : null}

          {d.status === "revoked" ? (
            <PrimaryButton
              label="Trust / restore"
              onPress={() => {
                trustDevice(d.id);
                addAudit(`Restored device ${d.name}`);
              }}
            />
          ) : null}
        </Card>
      ))}
    </Screen>
  );
}
