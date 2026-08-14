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
import { useAppTheme } from "@/theme/ThemeContext";

type ScreenProps = {
  title: string;
  children: React.ReactNode;
  onBack?: () => void;
  style?: ViewStyle;
};

export function Screen({ title, children, onBack, style }: ScreenProps) {
  const { colors } = useAppTheme();
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bg }]} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={[styles.root, style]} keyboardShouldPersistTaps="handled">
        {onBack ? (
          <Pressable onPress={onBack} style={styles.backRow}>
            <Text style={[styles.back, { color: colors.primary }]}>‹ Back</Text>
          </Pressable>
        ) : null}
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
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
  const { colors } = useAppTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.bgElevated }, style]}>
      {children}
    </View>
  );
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
  const { colors } = useAppTheme();
  const content = (
    <View style={[styles.row, { borderBottomColor: colors.divider }]}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      {right ?? (value ? <Text style={[styles.value, { color: colors.textDim }]}>{value}</Text> : null)}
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
  const { colors } = useAppTheme();
  return (
    <Pressable
      onPress={onPress}
      style={[styles.button, { backgroundColor: danger ? colors.danger : colors.primary }]}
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
  const { colors } = useAppTheme();
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      multiline={multiline}
      placeholderTextColor={colors.textFaint}
      style={[
        styles.input,
        {
          borderColor: colors.divider,
          backgroundColor: colors.bg,
          color: colors.text,
        },
        multiline && { minHeight: 80, textAlignVertical: "top" },
      ]}
    />
  );
}

export const styles = StyleSheet.create({
  safe: { flex: 1 },
  root: { padding: 20, paddingBottom: 60 },
  backRow: { marginBottom: 4 },
  back: { fontSize: 17, fontWeight: "600" },
  title: { fontSize: 26, fontWeight: "800", marginBottom: 18 },
  card: {
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 13,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  label: { fontSize: 16, flex: 1 },
  value: { fontWeight: "700", marginLeft: 12 },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  muted: { color: "#667781", lineHeight: 20 },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginVertical: 8,
    fontSize: 15,
  },
  hero: { fontSize: 19, fontWeight: "800", marginBottom: 5 },
  sectionTitle: { fontSize: 15, fontWeight: "800", marginBottom: 6 },
});
