import React, { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAppTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme/theme";

interface Props {
  title?: string;
  onSearchPress: () => void;
}

const Header: React.FC<Props> = ({ title = "Chats", onSearchPress }) => {
  const { colors, isDark, toggleTheme } = useAppTheme();
  const navigation = useNavigation<any>();
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    {
      label: "Archived chats",
      icon: "archive-outline" as const,
      onPress: () => navigation.navigate("Archived"),
    },
    {
      label: isDark ? "Switch to light mode" : "Switch to dark mode",
      icon: (isDark
        ? "sunny-outline"
        : "moon-outline") as keyof typeof Ionicons.glyphMap,
      onPress: toggleTheme,
    },
    { label: "Settings", icon: "settings-outline" as const, onPress: () => navigation.navigate("Settings") },
    { label: "Global search", icon: "search-outline" as const, onPress: () => navigation.navigate("GlobalSearch") },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.headerBg }]}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.actions}>
        <Pressable
          hitSlop={10}
          style={styles.iconBtn}
          onPress={() => navigation.navigate("Contacts")}
        >
          <Ionicons name="camera-outline" size={22} color="#fff" />
        </Pressable>
        <Pressable hitSlop={10} style={styles.iconBtn} onPress={onSearchPress}>
          <Ionicons name="search" size={21} color="#fff" />
        </Pressable>
        <Pressable
          hitSlop={10}
          style={styles.iconBtn}
          onPress={() => setMenuOpen(true)}
        >
          <Ionicons name="ellipsis-vertical" size={20} color="#fff" />
        </Pressable>
      </View>

      <Modal
        visible={menuOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setMenuOpen(false)}>
          <View
            style={[
              styles.menu,
              { backgroundColor: colors.bgElevated, top: 46 },
            ]}
          >
            {menuItems.map((item) => (
              <Pressable
                key={item.label}
                style={styles.menuRow}
                onPress={() => {
                  setMenuOpen(false);
                  item.onPress();
                }}
              >
                <Ionicons name={item.icon} size={17} color={colors.text} />
                <Text style={[styles.menuLabel, { color: colors.text }]}>
                  {item.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: { ...typography.h1, color: "#fff" },
  actions: { flexDirection: "row", alignItems: "center" },
  iconBtn: { marginLeft: 18 },
  backdrop: { flex: 1 },
  menu: {
    position: "absolute",
    right: 12,
    borderRadius: 10,
    paddingVertical: 6,
    minWidth: 210,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  menuLabel: { ...typography.body },
});

export default Header;
