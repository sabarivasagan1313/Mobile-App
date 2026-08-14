import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { useAppTheme } from "@/theme/ThemeContext";
import { radii } from "@/theme/theme";

const Dot: React.FC<{ delay: number; color: string }> = ({ delay, color }) => {
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(-4, { duration: 260 }),
          withTiming(0, { duration: 260 }),
        ),
        -1,
        true,
      ),
    );
  }, [delay, translateY]);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));
  return (
    <Animated.View style={[styles.dot, { backgroundColor: color }, style]} />
  );
};

const TypingIndicator: React.FC = () => {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.bubble,
        {
          backgroundColor: colors.bubbleIn,
          borderColor: colors.bubbleInBorder,
        },
      ]}
    >
      <Dot delay={0} color={colors.textDim} />
      <Dot delay={120} color={colors.textDim} />
      <Dot delay={240} color={colors.textDim} />
    </View>
  );
};

const styles = StyleSheet.create({
  bubble: {
    flexDirection: "row",
    alignSelf: "flex-start",
    gap: 4,
    borderRadius: radii.lg,
    borderTopLeftRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    marginVertical: 3,
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
});

export default TypingIndicator;
