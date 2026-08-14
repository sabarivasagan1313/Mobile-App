import React, { useRef, useState } from "react";
import { Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, PrimaryButton, styles } from "@/shared/Screen";
import { useCapstoneStore } from "@/state/capstoneStore";

type Props = NativeStackScreenProps<RootStackParamList, "BackupSync">;

export default function BackupSyncScreen({ navigation }: Props) {
  const settings = useCapstoneStore((s) => s.settings);
  const toggleSetting = useCapstoneStore((s) => s.toggleSetting);
  const addAudit = useCapstoneStore((s) => s.addAudit);
  const [progress, setProgress] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const startBackup = () => {
    if (timer.current) clearInterval(timer.current);
    setProgress(0);
    let i = 0;
    timer.current = setInterval(() => {
      i += 10;
      setProgress(i);
      if (i >= 100) {
        if (timer.current) clearInterval(timer.current);
        addAudit("Completed local chat backup");
      }
    }, 120);
  };

  return (
    <Screen title="Backup & Sync" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Chat backup</Text>
        <Text style={{ fontSize: 28, fontWeight: "800", color: "#00A884", marginVertical: 8 }}>
          {progress}%
        </Text>
        <PrimaryButton label="Start backup" onPress={startBackup} />
        <Text style={[styles.muted, { marginTop: 8 }]}>
          Wi-Fi only · Backup history · Restore backup (UI ready)
        </Text>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <PrimaryButton
          label={settings.wifiBackup ? "Wi-Fi only backup: ON" : "Wi-Fi only backup: OFF"}
          onPress={() => toggleSetting("wifiBackup")}
        />
        <PrimaryButton
          label={settings.autoDownload ? "Auto-download media: ON" : "Auto-download media: OFF"}
          onPress={() => toggleSetting("autoDownload")}
        />
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Data synchronization</Text>
        <Text style={styles.muted}>
          Contacts · groups · communities · incremental sync · conflict resolution · pending message recovery
        </Text>
      </Card>
    </Screen>
  );
}
