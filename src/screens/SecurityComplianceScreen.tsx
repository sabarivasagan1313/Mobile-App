import React, { useState } from "react";
import { Switch, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, styles } from "@/shared/Screen";
import { useCapstoneStore } from "@/state/capstoneStore";

type Props = NativeStackScreenProps<RootStackParamList, "SecurityCompliance">;

export default function SecurityComplianceScreen({ navigation }: Props) {
  const addAudit = useCapstoneStore((s) => s.addAudit);
  const [e2ee, setE2ee] = useState(true);
  const [retention, setRetention] = useState(true);
  const [mfa, setMfa] = useState(false);
  const [dlp, setDlp] = useState(true);

  const toggle = (key: string, value: boolean, setter: (v: boolean) => void) => {
    setter(value);
    addAudit(`${key} ${value ? "enabled" : "disabled"}`);
  };

  return (
    <Screen title="Security & Compliance" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Controls</Text>
        {(
          [
            ["End-to-end encryption (NaCl ready)", e2ee, setE2ee, "E2EE"],
            ["Message retention policy (90 days)", retention, setRetention, "Retention"],
            ["Require MFA for admin actions", mfa, setMfa, "MFA"],
            ["Data loss prevention hints", dlp, setDlp, "DLP"],
          ] as const
        ).map(([label, value, setter, key]) => (
          <View key={key} style={styles.row}>
            <Text style={[styles.label, { paddingRight: 12 }]}>{label}</Text>
            <Switch
              value={value}
              onValueChange={(v) => toggle(key, v, setter)}
              trackColor={{ true: "#00A884" }}
            />
          </View>
        ))}
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Compliance notes</Text>
        <Text style={styles.muted}>
          Local encryption helpers live in `src/encryption/e2eeService.ts`. Audit events are stored in
          the capstone store. Wire enterprise IdP / SIEM through the existing service layer for production.
        </Text>
      </Card>
    </Screen>
  );
}
