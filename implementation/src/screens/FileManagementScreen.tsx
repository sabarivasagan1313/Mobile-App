import React, { useMemo, useState } from "react";
import { Alert, Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, PrimaryButton, styles } from "@/shared/Screen";

type Props = NativeStackScreenProps<RootStackParamList, "FileManagement">;

type FileItem = {
  id: string;
  name: string;
  sizeMb: number;
  version: number;
  duplicateOf?: string;
};

const SEED: FileItem[] = [
  { id: "f1", name: "release-plan.pdf", sizeMb: 2.4, version: 3 },
  { id: "f2", name: "design-mock.png", sizeMb: 4.1, version: 1 },
  { id: "f3", name: "release-plan (1).pdf", sizeMb: 2.4, version: 1, duplicateOf: "f1" },
  { id: "f4", name: "standup-notes.docx", sizeMb: 0.6, version: 2 },
];

export default function FileManagementScreen({ navigation }: Props) {
  const [files, setFiles] = useState(SEED);
  const total = useMemo(() => files.reduce((s, f) => s + f.sizeMb, 0), [files]);
  const duplicates = files.filter((f) => f.duplicateOf);

  return (
    <Screen title="File Management" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Storage overview</Text>
        <Text style={styles.muted}>
          {files.length} files · {total.toFixed(1)} MB used · {duplicates.length} possible duplicates
        </Text>
      </Card>

      {files.map((f) => (
        <Card key={f.id}>
          <Text style={{ fontWeight: "700", fontSize: 16 }}>{f.name}</Text>
          <Text style={styles.muted}>
            {f.sizeMb} MB · v{f.version}
            {f.duplicateOf ? " · possible duplicate" : ""}
          </Text>
          <PrimaryButton
            label="Bump version"
            onPress={() =>
              setFiles((prev) =>
                prev.map((x) => (x.id === f.id ? { ...x, version: x.version + 1 } : x)),
              )
            }
          />
          {f.duplicateOf ? (
            <PrimaryButton
              label="Remove duplicate"
              danger
              onPress={() => setFiles((prev) => prev.filter((x) => x.id !== f.id))}
            />
          ) : null}
        </Card>
      ))}

      <PrimaryButton
        label="Scan for duplicates"
        onPress={() =>
          Alert.alert(
            "Scan complete",
            duplicates.length
              ? `Found ${duplicates.length} duplicate candidate(s).`
              : "No duplicates found.",
          )
        }
      />
    </Screen>
  );
}
