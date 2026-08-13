import React from "react";
import { Switch, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { Screen, Card, styles } from "@/shared/Screen";
import { useCapstoneStore } from "@/state/capstoneStore";

type Props = NativeStackScreenProps<RootStackParamList, "Accessibility">;

export default function AccessibilityScreen({ navigation }: Props) {
  const settings = useCapstoneStore((s) => s.settings);
  const toggleSetting = useCapstoneStore((s) => s.toggleSetting);

  const items: { key: string; label: string; help: string }[] = [
    { key: "highContrast", label: "High contrast", help: "Stronger text and border contrast" },
    { key: "reducedMotion", label: "Reduce motion", help: "Limit animations and transitions" },
    { key: "screenReaderHints", label: "Screen reader hints", help: "Extra accessibility labels" },
  ];

  return (
    <Screen title="Accessibility" onBack={() => navigation.goBack()}>
      <Card>
        <Text style={styles.sectionTitle}>Display & interaction</Text>
        {items.map((item) => (
          <View key={item.key}>
            <View style={styles.row}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.label}>{item.label}</Text>
                <Text style={styles.muted}>{item.help}</Text>
              </View>
              <Switch
                value={!!settings[item.key]}
                onValueChange={() => toggleSetting(item.key)}
                trackColor={{ true: "#00A884" }}
              />
            </View>
          </View>
        ))}
      </Card>
      <Card>
        <Text style={styles.muted}>
          Preferences persist with AsyncStorage through the capstone store and can drive theme/animation
          flags across the app.
        </Text>
      </Card>
    </Screen>
  );
}
