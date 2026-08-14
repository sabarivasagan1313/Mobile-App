import React, { useState } from "react";
import { Image, Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, Field, PrimaryButton, styles } from "@/shared/Screen";
import { useCapstoneStore } from "@/state/capstoneStore";

type Props = NativeStackScreenProps<RootStackParamList, "EnterpriseProfile">;

export default function EnterpriseProfileScreen({ navigation }: Props) {
  const addAudit = useCapstoneStore((s) => s.addAudit);
  const [name, setName] = useState("Alex Morgan");
  const [title, setTitle] = useState("Product Engineer");
  const [department, setDepartment] = useState("Mobile Platform");
  const [about, setAbout] = useState("Building reliable messaging experiences.");

  return (
    <Screen title="Enterprise Profile" onBack={() => navigation.goBack()}>
      <Card>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=8" }}
          style={{ width: 84, height: 84, borderRadius: 42, alignSelf: "center", marginBottom: 12 }}
        />
        <Text style={{ textAlign: "center", fontWeight: "800", fontSize: 18 }}>{name}</Text>
        <Text style={[styles.muted, { textAlign: "center" }]}>
          {title} · {department}
        </Text>
        <Text style={[styles.muted, { textAlign: "center", marginTop: 8 }]}>QR identity ready for scan flow</Text>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Edit profile</Text>
        <Field value={name} onChangeText={setName} placeholder="Display name" />
        <Field value={title} onChangeText={setTitle} placeholder="Job title" />
        <Field value={department} onChangeText={setDepartment} placeholder="Department" />
        <Field value={about} onChangeText={setAbout} placeholder="About" multiline />
        <PrimaryButton
          label="Save profile"
          onPress={() => addAudit(`Updated enterprise profile (${name})`)}
        />
      </Card>
    </Screen>
  );
}
