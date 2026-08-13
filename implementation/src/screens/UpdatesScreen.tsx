import React from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { contacts } from "@/data/contacts";
import { useAppTheme } from "@/theme/ThemeContext";
import { useNavigation } from "@react-navigation/native";
import { typography } from "@/theme/theme";

const UpdatesScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={["top"]}
    >
      <View style={[styles.header, { backgroundColor: colors.headerBg }]}>
        <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between"}}><Text style={styles.title}>Updates</Text><View style={{flexDirection:"row",gap:12}}><Ionicons name="shield-checkmark-outline" size={22} color="#fff" onPress={() => navigation.navigate("StatusPrivacy")} /><Ionicons name="add-circle-outline" size={24} color="#fff" onPress={() => navigation.navigate("CreateStatus")} /><Ionicons name="sparkles-outline" size={22} color="#fff" onPress={() => navigation.navigate("Status")} /></View></View>
      </View>
      <FlatList
        data={contacts}
        keyExtractor={(c) => c.id}
        ListHeaderComponent={
          <View style={styles.myStatusRow}>
            <View>
              <Image
                source={{ uri: "https://i.pravatar.cc/150?img=8" }}
                style={styles.myAvatar}
              />
              <View
                style={[
                  styles.addBadge,
                  { backgroundColor: colors.primary, borderColor: colors.bg },
                ]}
              >
                <Ionicons name="add" size={13} color="#fff" />
              </View>
            </View>
            <View style={{ marginLeft: 12 }}>
              <Text style={[styles.name, { color: colors.text }]}>
                My status
              </Text>
              <Text style={[styles.meta, { color: colors.textDim }]}>
                Tap to add status update
              </Text>
            </View>
          </View>
        }
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            <View
              style={[
                styles.ring,
                {
                  borderColor:
                    index % 2 === 0 ? colors.primary : colors.textFaint,
                },
              ]}
            >
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
            </View>
            <View style={{ marginLeft: 12 }}>
              <Text style={[styles.name, { color: colors.text }]}>
                {item.name}
              </Text>
              <Text style={[styles.meta, { color: colors.textDim }]}>
                {index % 2 === 0 ? "Today, 2:14 PM" : "Yesterday, 9:02 PM"}
              </Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 16, paddingVertical: 14 },
  title: { ...typography.h1, color: "#fff" },
  myStatusRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  myAvatar: { width: 52, height: 52, borderRadius: 26 },
  addBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  ring: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  name: { ...typography.bodyMedium },
  meta: { ...typography.caption, marginTop: 2 },
});

export default UpdatesScreen;
