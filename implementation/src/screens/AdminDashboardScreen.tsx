import React, { useEffect, useState } from "react";
import { Alert, Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, Field, PrimaryButton, styles } from "@/shared/Screen";
import { useCapstoneStore } from "@/state/capstoneStore";

type Props = NativeStackScreenProps<RootStackParamList, "AdminDashboard">;

export default function AdminDashboardScreen({ navigation }: Props) {
  const { audit, addAudit, hydrate, groups } = useCapstoneStore();
  const [user, setUser] = useState("");

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <Screen title="Admin Dashboard" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Organization overview</Text>
        <Text style={styles.muted}>{groups.length} managed groups · RBAC roles ready for backend</Text>
        <Text style={styles.muted}>Roles: Owner · Admin · Moderator · Member</Text>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>User actions</Text>
        <Field value={user} onChangeText={setUser} placeholder="User email or id" />
        <PrimaryButton
          label="Suspend user (local audit)"
          danger
          onPress={() => {
            if (!user.trim()) {
              Alert.alert("User required", "Enter a user id or email.");
              return;
            }
            addAudit(`Suspended user ${user.trim()}`);
            setUser("");
            Alert.alert("Recorded", "Suspension logged in the local audit trail.");
          }}
        />
        <PrimaryButton
          label="Promote to admin (local audit)"
          onPress={() => {
            if (!user.trim()) return;
            addAudit(`Promoted ${user.trim()} to admin`);
            setUser("");
          }}
        />
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Audit log</Text>
        {audit.length === 0 ? (
          <Text style={styles.muted}>No events yet.</Text>
        ) : (
          audit.map((a) => (
            <Text key={a.id} style={{ paddingVertical: 8, borderBottomWidth: 0.5, borderColor: "#E2E8E5" }}>
              <Text style={{ fontWeight: "700" }}>{a.actor}</Text>: {a.action}
              {"\n"}
              <Text style={styles.muted}>{new Date(a.timestamp).toLocaleString()}</Text>
            </Text>
          ))
        )}
      </Card>
    </Screen>
  );
}
