import React, { useState } from "react";
import { Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, Field, PrimaryButton, styles } from "@/shared/Screen";
import { useCapstoneStore } from "@/state/capstoneStore";

type Props = NativeStackScreenProps<RootStackParamList, "EnterpriseGroups">;

export default function EnterpriseGroupsScreen({ navigation }: Props) {
  const { groups, addGroup } = useCapstoneStore();
  const [name, setName] = useState("");

  return (
    <Screen title="Groups & Communities" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Create group</Text>
        <Field value={name} onChangeText={setName} placeholder="Group name" />
        <PrimaryButton
          label="Create group"
          onPress={() => {
            if (!name.trim()) return;
            addGroup(name.trim());
            setName("");
          }}
        />
      </Card>

      {groups.map((g) => (
        <Card key={g.id}>
          <Text style={{ fontSize: 17, fontWeight: "700" }}>{g.name}</Text>
          <Text style={styles.muted}>
            {g.members} members · Admins: {g.admins.join(", ")}
          </Text>
          <Text style={{ marginTop: 6, fontWeight: "600", color: g.announcementOnly ? "#E08A00" : "#00A884" }}>
            {g.announcementOnly ? "Announcement only" : "Open discussion"}
          </Text>
        </Card>
      ))}
    </Screen>
  );
}
