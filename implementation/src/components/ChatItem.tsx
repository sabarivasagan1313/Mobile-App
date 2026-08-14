import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { Chat } from "@/types";
import { useAppTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme/theme";
import { formatListTimestamp } from "@/utils/formatters";

interface Props {
  chat: Chat;
  onPress: () => void;
  onLongPress: () => void;
  onSwipeArchive: () => void;
  onSwipePin: () => void;
}

const SWIPE_THRESHOLD = 80;

const ChatItem: React.FC<Props> = ({
  chat,
  onPress,
  onLongPress,
  onSwipeArchive,
  onSwipePin,
}) => {
  const { colors } = useAppTheme();
  const translateX = useSharedValue(0);

  const triggerArchive = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onSwipeArchive();
  };
  const triggerPin = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onSwipePin();
  };

  const pan = Gesture.Pan()
    .activeOffsetX([-12, 12])
    .failOffsetY([-10, 10])
    .onUpdate((e) => {
      translateX.value = Math.max(-110, Math.min(110, e.translationX));
    })
    .onEnd((e) => {
      if (e.translationX < -SWIPE_THRESHOLD) {
        runOnJS(triggerArchive)();
      } else if (e.translationX > SWIPE_THRESHOLD) {
        runOnJS(triggerPin)();
      }
      translateX.value = withSpring(0);
    });

  const rowStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));
  const leftActionStyle = useAnimatedStyle(() => ({
    opacity:
      translateX.value > 10
        ? Math.min(1, translateX.value / SWIPE_THRESHOLD)
        : 0,
  }));
  const rightActionStyle = useAnimatedStyle(() => ({
    opacity:
      translateX.value < -10
        ? Math.min(1, -translateX.value / SWIPE_THRESHOLD)
        : 0,
  }));

  const statusIcon = () => {
    if (!chat.isLastMessageMine) return null;
    if (chat.status === "read")
      return (
        <Ionicons name="checkmark-done" size={15} color={colors.primary} />
      );
    if (chat.status === "delivered")
      return (
        <Ionicons name="checkmark-done" size={15} color={colors.textFaint} />
      );
    return <Ionicons name="checkmark" size={15} color={colors.textFaint} />;
  };

  return (
    <View>
      <Animated.View style={[styles.leftAction, leftActionStyle]}>
        <Ionicons name="pin" size={20} color="#fff" />
        <Text style={styles.actionLabel}>Pin</Text>
      </Animated.View>
      <Animated.View style={[styles.rightAction, rightActionStyle]}>
        <Text style={styles.actionLabel}>Archive</Text>
        <Ionicons name="archive" size={20} color="#fff" />
      </Animated.View>

      <GestureDetector gesture={pan}>
        <Animated.View style={rowStyle}>
          <Pressable
            onPress={onPress}
            onLongPress={onLongPress}
            delayLongPress={280}
            style={[styles.row, { backgroundColor: colors.bg }]}
          >
            <View>
              <Image source={{ uri: chat.avatar }} style={styles.avatar} />
              {chat.online && (
                <View
                  style={[
                    styles.onlineDot,
                    { borderColor: colors.bg, backgroundColor: colors.online },
                  ]}
                />
              )}
            </View>

            <View style={styles.middle}>
              <View style={styles.topLine}>
                <View style={styles.nameRow}>
                  {chat.pinned && (
                    <Ionicons
                      name="pin"
                      size={11}
                      color={colors.textFaint}
                      style={{ marginRight: 3 }}
                    />
                  )}
                  <Text
                    style={[styles.name, { color: colors.text }]}
                    numberOfLines={1}
                  >
                    {chat.name}
                  </Text>
                  {chat.verified && (
                    <Ionicons
                      name="checkmark-circle"
                      size={13}
                      color={colors.primary}
                      style={{ marginLeft: 4 }}
                    />
                  )}
                </View>
                <Text
                  style={[
                    styles.time,
                    {
                      color:
                        chat.unreadCount > 0
                          ? colors.primary
                          : colors.textFaint,
                    },
                  ]}
                >
                  {formatListTimestamp(chat.timestamp)}
                </Text>
              </View>

              <View style={styles.bottomLine}>
                <View style={styles.previewRow}>
                  {statusIcon()}
                  {chat.status === "typing" ? (
                    <Text
                      style={[styles.typing, { color: colors.primary }]}
                      numberOfLines={1}
                    >
                      typing...
                    </Text>
                  ) : (
                    <Text
                      style={[styles.preview, { color: colors.textDim }]}
                      numberOfLines={1}
                    >
                      {chat.lastMessage}
                    </Text>
                  )}
                </View>
                <View style={styles.badges}>
                  {chat.muted && (
                    <Ionicons
                      name="volume-mute"
                      size={15}
                      color={colors.textFaint}
                      style={{ marginRight: 6 }}
                    />
                  )}
                  {chat.unreadCount > 0 && (
                    <View
                      style={[
                        styles.unreadBadge,
                        { backgroundColor: colors.primary },
                      ]}
                    >
                      <Text style={styles.unreadText}>
                        {chat.unreadCount > 99 ? "99+" : chat.unreadCount}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            </View>
          </Pressable>
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 12,
  },
  avatar: { width: 54, height: 54, borderRadius: 27 },
  onlineDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 2,
  },
  middle: { flex: 1 },
  topLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  nameRow: { flexDirection: "row", alignItems: "center", flexShrink: 1 },
  name: { ...typography.bodyMedium, flexShrink: 1 },
  time: { ...typography.tiny },
  bottomLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 3,
  },
  previewRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    flex: 1,
    marginRight: 8,
  },
  preview: { ...typography.caption, flexShrink: 1 },
  typing: { ...typography.caption, fontStyle: "italic" },
  badges: { flexDirection: "row", alignItems: "center" },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  unreadText: { color: "#fff", fontSize: 11, fontWeight: "700" },
  leftAction: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 110,
    backgroundColor: "#4C9AFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  rightAction: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    width: 110,
    backgroundColor: "#E5484D",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  actionLabel: { color: "#fff", fontSize: 12, fontWeight: "700" },
});

export default ChatItem;
