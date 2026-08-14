import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  runOnJS,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { Message } from "@/types";
import { useAppTheme } from "@/theme/ThemeContext";
import { radii, typography } from "@/theme/theme";
import { formatDuration, formatTime } from "@/utils/formatters";
import DeliveryStatus from "./DeliveryStatus";

interface Props {
  message: Message;
  quotedMessage?: Message;
  isSelected?: boolean;
  selectionMode?: boolean;
  onReply: (m: Message) => void;
  onLongPress: (m: Message) => void;
  onToggleSelect: (id: string) => void;
  onJumpToReply: (id: string) => void;
}

const MessageBubble: React.FC<Props> = ({
  message,
  quotedMessage,
  isSelected,
  selectionMode,
  onReply,
  onLongPress,
  onToggleSelect,
  onJumpToReply,
}) => {
  const { colors } = useAppTheme();
  const translateX = useSharedValue(0);
  const replyOpacity = useSharedValue(0);
  const isOut = message.isOutgoing;

  const triggerReply = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onReply(message);
  };

  const pan = Gesture.Pan()
    .activeOffsetX([-15, 15])
    .failOffsetY([-12, 12])
    .onUpdate((e) => {
      const clamped = Math.max(-70, Math.min(70, e.translationX));
      translateX.value = clamped;
      replyOpacity.value = Math.min(1, Math.abs(clamped) / 55);
    })
    .onEnd((e) => {
      const shouldTrigger = Math.abs(e.translationX) > 55;
      translateX.value = withSpring(0);
      replyOpacity.value = withTiming(0);
      if (shouldTrigger) runOnJS(triggerReply)();
    });

  const rowStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));
  const iconStyle = useAnimatedStyle(() => ({
    opacity: replyOpacity.value,
    transform: [{ scale: 0.6 + replyOpacity.value * 0.4 }],
  }));

  const handlePress = () => {
    if (selectionMode) onToggleSelect(message.id);
  };

  const bubbleColor = isOut ? colors.bubbleOut : colors.bubbleIn;

  return (
    <Animated.View
      entering={FadeInUp.duration(220)}
      style={[styles.wrapper, isOut ? styles.wrapperOut : styles.wrapperIn]}
    >
      <Animated.View
        style={[
          styles.replyIcon,
          isOut ? { right: -34 } : { left: -34 },
          { backgroundColor: colors.glass },
          iconStyle,
        ]}
      >
        <Ionicons name="arrow-undo" size={18} color={colors.primary} />
      </Animated.View>

      <GestureDetector gesture={pan}>
        <Animated.View style={rowStyle}>
          <Pressable
            onPress={handlePress}
            onLongPress={() => onLongPress(message)}
            delayLongPress={220}
            style={[
              styles.bubble,
              {
                backgroundColor: bubbleColor,
                borderColor: colors.bubbleInBorder,
              },
              isOut ? styles.bubbleOutShape : styles.bubbleInShape,
              message.type === "image"
                ? styles.bubbleImagePad
                : styles.bubblePad,
              isSelected && { borderWidth: 2, borderColor: colors.accent },
            ]}
          >
            {quotedMessage && (
              <View style={[styles.quote, { backgroundColor: colors.glass }]}>
                <View
                  style={[styles.quoteBar, { backgroundColor: colors.primary }]}
                />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.quoteName, { color: colors.primary }]}>
                    {quotedMessage.isOutgoing
                      ? "You"
                      : quotedMessage.senderName}
                  </Text>
                  <Text
                    style={[styles.quoteText, { color: colors.textDim }]}
                    numberOfLines={1}
                  >
                    {quotedMessage.type === "text"
                      ? quotedMessage.text
                      : quotedMessage.type === "image"
                        ? "📷 Photo"
                        : "🎤 Voice message"}
                  </Text>
                </View>
              </View>
            )}

            {message.type === "text" && (
              <Text style={[styles.text, { color: colors.text }]}>
                {message.deleted ? "This message was deleted" : message.text}
              </Text>
            )}

            {message.type === "image" && (
              <Image
                source={{ uri: message.imageUri }}
                style={styles.image}
                resizeMode="cover"
              />
            )}

            {message.type === "voice" && (
              <View style={styles.voiceRow}>
                <View
                  style={[styles.playBtn, { backgroundColor: colors.primary }]}
                >
                  <Ionicons
                    name="play"
                    size={14}
                    color="#fff"
                    style={{ marginLeft: 2 }}
                  />
                </View>
                <View style={styles.waveform}>
                  {Array.from({ length: 20 }).map((_, i) => (
                    <View
                      key={i}
                      style={[
                        styles.waveBar,
                        {
                          height: 4 + ((i * 7) % 14),
                          backgroundColor: colors.textFaint,
                        },
                      ]}
                    />
                  ))}
                </View>
                <Text style={[styles.voiceDuration, { color: colors.textDim }]}>
                  {formatDuration(message.voiceDurationSec ?? 0)}
                </Text>
              </View>
            )}

            {message.type === "video" && (
              <View style={styles.videoBox}>
                <Image source={{ uri: message.mediaUri }} style={styles.image} resizeMode="cover" />
                <View style={styles.videoPlay}><Ionicons name="play" size={24} color="#fff" /></View>
              </View>
            )}

            {message.type === "document" && (
              <View style={styles.fileRow}>
                <Ionicons name="document-text-outline" size={28} color={colors.primary} />
                <View style={{flex:1}}>
                  <Text style={[styles.text,{color:colors.text}]} numberOfLines={2}>{message.fileName ?? "Document"}</Text>
                  <Text style={[styles.voiceDuration,{color:colors.textDim}]}>{message.fileSize ? `${(message.fileSize/1024).toFixed(1)} KB` : "Document"}</Text>
                </View>
              </View>
            )}

            {message.type === "audio" && (
              <View style={styles.voiceRow}>
                <View style={[styles.playBtn,{backgroundColor:colors.primary}]}><Ionicons name="play" size={14} color="#fff" /></View>
                <View style={styles.waveform}>{Array.from({length:20}).map((_,i)=><View key={i} style={[styles.waveBar,{height:4+((i*7)%14),backgroundColor:colors.textFaint}]} />)}</View>
                <Text style={[styles.voiceDuration,{color:colors.textDim}]}>{formatDuration(message.voiceDurationSec ?? 0)}</Text>
              </View>
            )}

            <View
              style={[
                styles.metaRow,
                message.type === "image" && styles.metaRowOverlay,
              ]}
            >
              <Text
                style={[
                  styles.time,
                  { color: message.type === "image" ? "#fff" : colors.textDim },
                ]}
              >
                {formatTime(message.timestamp)}
              </Text>
              {isOut && <DeliveryStatus status={message.status} size={13} />}
              {message.starred && (
                <Ionicons
                  name="star"
                  size={10}
                  color={colors.accent}
                  style={{ marginLeft: 4 }}
                />
              )}
            </View>
          </Pressable>
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: { marginVertical: 3, maxWidth: "82%" },
  wrapperOut: { alignSelf: "flex-end" },
  wrapperIn: { alignSelf: "flex-start" },
  replyIcon: {
    position: "absolute",
    top: "50%",
    marginTop: -14,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  bubble: { borderRadius: radii.lg, overflow: "hidden", borderWidth: 1 },
  bubbleOutShape: { borderTopRightRadius: 4 },
  bubbleInShape: { borderTopLeftRadius: 4 },
  bubblePad: { paddingHorizontal: 10, paddingVertical: 7 },
  bubbleImagePad: { padding: 3 },
  text: { ...typography.body },
  image: { width: 220, height: 260, borderRadius: radii.md },
  videoBox: { position:"relative" },
  videoPlay: { position:"absolute", left:86, top:106, width:48, height:48, borderRadius:24, backgroundColor:"rgba(0,0,0,.55)", alignItems:"center", justifyContent:"center" },
  fileRow: { flexDirection:"row", alignItems:"center", gap:10, minWidth:210, paddingVertical:5 },
  voiceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    minWidth: 200,
    paddingVertical: 4,
  },
  playBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  waveform: { flexDirection: "row", alignItems: "center", gap: 2, flex: 1 },
  waveBar: { width: 2.5, borderRadius: 2 },
  voiceDuration: { ...typography.tiny },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
    marginTop: 3,
    paddingHorizontal: 2,
    gap: 4,
  },
  metaRowOverlay: {
    position: "absolute",
    bottom: 6,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 8,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  time: { ...typography.tiny },
  quote: {
    flexDirection: "row",
    borderRadius: radii.sm,
    padding: 6,
    marginBottom: 5,
    overflow: "hidden",
  },
  quoteBar: { width: 3, alignSelf: "stretch", borderRadius: 2, marginRight: 8 },
  quoteName: { ...typography.tiny, fontWeight: "700" },
  quoteText: { ...typography.tiny, marginTop: 1 },
});

export default MessageBubble;
