import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ScreenProps = {
  title: string;
  children: React.ReactNode;
  onBack?: () => void;
  style?: ViewStyle;
};

export function Screen({ title, children, onBack, style }: ScreenProps) {
  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={[styles.root, style]} keyboardShouldPersistTaps="handled">
        {onBack ? (
          <Pressable onPress={onBack} style={styles.backRow}>
            <Text style={styles.back}>‹ Back</Text>
          </Pressable>
        ) : null}
        <Text style={styles.title}>{title}</Text>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Row({
  label,
  value,
  onPress,
  right,
}: {
  label: string;
  value?: string;
  onPress?: () => void;
  right?: React.ReactNode;
}) {
  const content = (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      {right ?? (value ? <Text style={styles.value}>{value}</Text> : null)}
    </View>
  );
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
        {content}
      </Pressable>
    );
  }
  return content;
}

export function PrimaryButton({
  label,
  onPress,
  danger,
}: {
  label: string;
  onPress: () => void;
  danger?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.button, danger && styles.buttonDanger]}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

export function Field({
  value,
  onChangeText,
  placeholder,
  multiline,
}: {
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  multiline?: boolean;
}) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      multiline={multiline}
      style={[styles.input, multiline && { minHeight: 80, textAlignVertical: "top" }]}
      placeholderTextColor="#8FA39D"
    />
  );
}

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F4F7F5" },
  root: { padding: 20, paddingBottom: 60 },
  backRow: { marginBottom: 4 },
  back: { fontSize: 17, color: "#0B9E76", fontWeight: "600" },
  title: { fontSize: 26, fontWeight: "800", marginBottom: 18, color: "#101B18" },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 13,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: "#E2E8E5",
  },
  label: { fontSize: 16, flex: 1, color: "#101B18" },
  value: { fontWeight: "700", marginLeft: 12, color: "#5B6E68" },
  button: {
    backgroundColor: "#00A884",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonDanger: { backgroundColor: "#E5484D" },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  muted: { color: "#667781", lineHeight: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#D5DED9",
    borderRadius: 10,
    padding: 12,
    marginVertical: 8,
    fontSize: 15,
    backgroundColor: "#FAFCFA",
    color: "#101B18",
  },
  hero: { fontSize: 19, fontWeight: "800", marginBottom: 5, color: "#101B18" },
  sectionTitle: { fontSize: 15, fontWeight: "800", marginBottom: 6, color: "#101B18" },
});
