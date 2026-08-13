import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAppTheme } from "@/theme/ThemeContext";

export default function StatusSection({ onPress }: { onPress?: () => void }) {
  const { colors } = useAppTheme();
  const navigation = useNavigation<any>();
  const handle = onPress || (() => navigation.navigate("Status"));
  return (
    <Pressable onPress={handle} style={styles.row}>
      <View>
        <Image source={{ uri: "https://i.pravatar.cc/150?img=8" }} style={styles.avatar} />
        <View style={[styles.badge, { backgroundColor: colors.primary }]}>
          <Ionicons name="add" size={14} color="#fff" />
        </View>
      </View>
      <View style={styles.text}>
        <Text style={[styles.title, { color: colors.text }]}>My status</Text>
        <Text style={[styles.sub, { color: colors.textDim }]}>Tap to add status update</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 14 },
  avatar: { width: 52, height: 52, borderRadius: 26 },
  badge: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  text: { marginLeft: 12 },
  title: { fontSize: 16, fontWeight: "700" },
  sub: { marginTop: 2, fontSize: 13 },
});
