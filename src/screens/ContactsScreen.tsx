import React from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStackParamList } from "@/types";
import { contacts } from "@/data/contacts";
import { useAppTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme/theme";

type Props = NativeStackScreenProps<RootStackParamList, "Contacts">;

const ContactsScreen: React.FC<Props> = ({ navigation }) => {
  const { colors } = useAppTheme();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={["top"]}
    >
      <View style={[styles.header, { backgroundColor: colors.headerBg }]}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </Pressable>
        <Text style={styles.title}>Select contact</Text>
      </View>
      <FlatList
        data={contacts}
        keyExtractor={(c) => c.id}
        contentContainerStyle={{ paddingVertical: 8 }}
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() => navigation.navigate("Chat", { chatId: "chat1" })}
          >
            <View>
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
              {item.online && (
                <View
                  style={[
                    styles.onlineDot,
                    { borderColor: colors.bg, backgroundColor: colors.online },
                  ]}
                />
              )}
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={[styles.name, { color: colors.text }]}>
                {item.name}
              </Text>
              <Text
                style={[styles.about, { color: colors.textDim }]}
                numberOfLines={1}
              >
                {item.about}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  title: { ...typography.h2, color: "#fff" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  onlineDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
  },
  name: { ...typography.bodyMedium },
  about: { ...typography.caption, marginTop: 2 },
});

export default ContactsScreen;
