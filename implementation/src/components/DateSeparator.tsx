import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useAppTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme/theme";

const DateSeparator: React.FC<{ label: string }> = ({ label }) => {
  const { colors } = useAppTheme();
  return (
    <View style={styles.container}>
      <View style={[styles.pill, { backgroundColor: colors.glass }]}>
        <Text style={[styles.label, { color: colors.textDim }]}>{label}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: "center", marginVertical: 10 },
  pill: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  label: { ...typography.tiny, fontWeight: "600" },
});

export default DateSeparator;
