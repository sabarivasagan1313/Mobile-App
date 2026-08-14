import React, { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStackParamList, Chat } from "@/types";
import { useAppTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme/theme";
import { useChats } from "@/hooks/useChats";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import ChatItem from "@/components/ChatItem";
import FloatingButton from "@/components/FloatingButton";
import ChatActionSheet from "@/components/ChatActionSheet";
import SkeletonLoader from "@/components/SkeletonLoader";

const ChatListScreen: React.FC = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { colors } = useAppTheme();
  const {
    chats,
    loading,
    refreshing,
    query,
    setQuery,
    onRefresh,
    togglePin,
    toggleMute,
    toggleArchive,
    deleteChat,
    markRead,
  } = useChats();
  const [searchVisible, setSearchVisible] = useState(false);
  const [actionChat, setActionChat] = useState<Chat | null>(null);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={["top"]}
    >
      <Header onSearchPress={() => navigation.navigate("GlobalSearch")} />
      {searchVisible && <SearchBar value={query} onChangeText={setQuery} />}

      {loading ? (
        <SkeletonLoader />
      ) : (
        <FlatList
          data={chats}
          keyExtractor={(c) => c.id}
          refreshing={refreshing}
          onRefresh={onRefresh}
          contentContainerStyle={{ paddingBottom: 90 }}
          ItemSeparatorComponent={() => (
            <View
              style={{
                height: StyleSheet.hairlineWidth,
                backgroundColor: colors.divider,
                marginLeft: 80,
              }}
            />
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={[styles.emptyText, { color: colors.textDim }]}>
                No chats found
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <ChatItem
              chat={item}
              onPress={() => {
                markRead(item.id);
                navigation.navigate("Chat", { chatId: item.id });
              }}
              onLongPress={() => setActionChat(item)}
              onSwipeArchive={() => toggleArchive(item.id)}
              onSwipePin={() => togglePin(item.id)}
            />
          )}
        />
      )}

      <FloatingButton onPress={() => navigation.navigate("Contacts")} />

      <ChatActionSheet
        chat={actionChat}
        onClose={() => setActionChat(null)}
        onPin={togglePin}
        onMute={toggleMute}
        onArchive={toggleArchive}
        onDelete={deleteChat}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  empty: { alignItems: "center", justifyContent: "center", paddingTop: 80 },
  emptyText: { ...typography.body },
});

export default ChatListScreen;
