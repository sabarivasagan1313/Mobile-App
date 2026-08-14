import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "@/theme/ThemeContext";
import { SearchFilter } from "../types/search.types";

const OPTIONS: { key: SearchFilter; label: string; icon: keyof typeof Ionicons.glyphMap; bg: string; color: string }[] = [
  { key: "photos", label: "Photos", icon: "image-outline", bg: "#EDE9FE", color: "#7C3AED" },
  { key: "videos", label: "Videos", icon: "videocam-outline", bg: "#FEE2E2", color: "#DC2626" },
  { key: "documents", label: "Documents", icon: "document-text-outline", bg: "#DBEAFE", color: "#2563EB" },
  { key: "links", label: "Links", icon: "link-outline", bg: "#D1FAE5", color: "#059669" },
  { key: "audio", label: "Audio", icon: "headset-outline", bg: "#FFEDD5", color: "#EA580C" },
  { key: "gifs", label: "GIFs", icon: "sparkles-outline", bg: "#EDE9FE", color: "#7C3AED" },
  { key: "contacts", label: "Contacts", icon: "person-outline", bg: "#E0F2FE", color: "#0284C7" },
  { key: "location", label: "Location", icon: "location-outline", bg: "#FFEDD5", color: "#C2410C" },
  { key: "polls", label: "Polls", icon: "bar-chart-outline", bg: "#E0E7FF", color: "#4F46E5" },
];

type Props = {
  visible: boolean;
  selected: SearchFilter[];
  onToggle: (f: SearchFilter) => void;
  onReset: () => void;
  onApply: () => void;
  onClose: () => void;
};

export default function AdvancedFiltersSheet({
  visible,
  selected,
  onToggle,
  onReset,
  onApply,
  onClose,
}: Props) {
  const { colors, isDark } = useAppTheme();
  const sheetBg = isDark ? colors.bgElevated : "#FFFFFF";
  const cardBg = isDark ? colors.bg : "#FFFFFF";
  const border = isDark ? colors.divider : "#E2E8F0";

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={[styles.backdrop, { backgroundColor: colors.overlay }]} onPress={onClose} />
      <View style={[styles.sheet, { backgroundColor: sheetBg }]}>
        <View style={[styles.handle, { backgroundColor: colors.divider }]} />
        <View style={styles.header}>
          <View>
            <Text style={[styles.title, { color: colors.text }]}>Advanced filters</Text>
            <Text style={[styles.sub, { color: colors.textDim }]}>Select multiple content types</Text>
          </View>
          <Pressable onPress={onClose} style={[styles.closeBtn, { backgroundColor: isDark ? colors.glass : "#F1F5F9" }]}>
            <Ionicons name="close" size={20} color={colors.textDim} />
          </Pressable>
        </View>

        <View style={styles.grid}>
          {OPTIONS.map((opt) => {
            const active = selected.includes(opt.key);
            return (
              <Pressable
                key={opt.key}
                onPress={() => onToggle(opt.key)}
                style={[
                  styles.card,
                  { backgroundColor: cardBg, borderColor: active ? colors.primary : border },
                  active && { backgroundColor: colors.primarySoft },
                ]}
              >
                <View style={[styles.iconWrap, { backgroundColor: opt.bg }]}>
                  <Ionicons name={opt.icon} size={20} color={opt.color} />
                </View>
                <Text style={[styles.cardLabel, { color: colors.text }]}>{opt.label}</Text>
                <View
                  style={[
                    styles.check,
                    { borderColor: active ? colors.primary : colors.divider },
                    active && { backgroundColor: colors.primary },
                  ]}
                >
                  {active ? <Ionicons name="checkmark" size={14} color="#fff" /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.footer}>
          <Pressable style={[styles.reset, { backgroundColor: isDark ? colors.glass : "#F1F5F9" }]} onPress={onReset}>
            <Text style={[styles.resetText, { color: colors.textDim }]}>Reset</Text>
          </Pressable>
          <Pressable style={[styles.apply, { backgroundColor: colors.primary }]} onPress={onApply}>
            <Text style={styles.applyText}>
              Show results{selected.length ? ` (${selected.length})` : ""}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1 },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingBottom: 28,
    paddingTop: 10,
  },
  handle: {
    alignSelf: "center",
    width: 44,
    height: 4,
    borderRadius: 2,
    marginBottom: 12,
  },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 },
  title: { fontSize: 22, fontWeight: "800" },
  sub: { marginTop: 4 },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  card: {
    width: "48%",
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  iconWrap: { width: 36, height: 36, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  cardLabel: { flex: 1, fontWeight: "700", fontSize: 14 },
  check: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  footer: { flexDirection: "row", gap: 12, marginTop: 20 },
  reset: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  resetText: { fontWeight: "700" },
  apply: {
    flex: 2,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  applyText: { fontWeight: "800", color: "#fff" },
});
