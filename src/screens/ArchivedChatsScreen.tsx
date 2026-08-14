import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStackParamList } from "@/types";
import { useAppTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme/theme";
import { useChats } from "@/hooks/useChats";
import ChatItem from "@/components/ChatItem";

type Props = NativeStackScreenProps<RootStackParamList, "Archived">;

const ArchivedChatsScreen: React.FC<Props> = ({ navigation }) => {
  const { colors } = useAppTheme();
  const { archivedChats, togglePin, toggleArchive } = useChats();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={["top"]}
    >
      <View style={[styles.header, { backgroundColor: colors.headerBg }]}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </Pressable>
        <Text style={styles.title}>Archived chats</Text>
      </View>
      <FlatList
        data={archivedChats}
        keyExtractor={(c) => c.id}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="archive-outline"
              size={40}
              color={colors.textFaint}
            />
            <Text style={[styles.emptyText, { color: colors.textDim }]}>
              No archived chats
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <ChatItem
            chat={item}
            onPress={() => navigation.navigate("Chat", { chatId: item.id })}
            onLongPress={() => toggleArchive(item.id)}
            onSwipeArchive={() => toggleArchive(item.id)}
            onSwipePin={() => togglePin(item.id)}
          />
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
  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 100,
    gap: 8,
  },
  emptyText: { ...typography.body },
});

export default ArchivedChatsScreen;
