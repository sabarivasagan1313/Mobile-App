import React, { useMemo, useState } from "react";
import { Alert, Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, PrimaryButton, styles } from "@/shared/Screen";

type Props = NativeStackScreenProps<RootStackParamList, "Storage">;

export default function StorageScreen({ navigation }: Props) {
  const [photos, setPhotos] = useState(420);
  const [videos, setVideos] = useState(88);
  const [docs, setDocs] = useState(35);
  const [cacheMb, setCacheMb] = useState(186);

  const total = useMemo(() => photos * 0.8 + videos * 4.2 + docs * 0.3 + cacheMb, [photos, videos, docs, cacheMb]);

  return (
    <Screen title="Storage & Data" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Estimated usage</Text>
        <Text style={{ fontSize: 28, fontWeight: "800", color: "#00A884" }}>{total.toFixed(0)} MB</Text>
        <Text style={styles.muted}>Photos {photos} · Videos {videos} · Documents {docs} · Cache {cacheMb} MB</Text>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Manage</Text>
        <PrimaryButton
          label="Clear cache"
          onPress={() => {
            setCacheMb(12);
            Alert.alert("Cache cleared", "Temporary files removed on this device.");
          }}
        />
        <PrimaryButton
          label="Reset media counters (demo)"
          danger
          onPress={() => {
            setPhotos(0);
            setVideos(0);
            setDocs(0);
          }}
        />
      </Card>

      <Card>
        <Text style={styles.muted}>
          Production builds should read real filesystem usage via expo-file-system and server-side media quotas.
        </Text>
      </Card>
    </Screen>
  );
}
