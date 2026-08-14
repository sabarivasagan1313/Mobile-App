import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import type { SharedValue } from "react-native-reanimated";
import { useAppTheme } from "@/theme/ThemeContext";

const SkeletonRow: React.FC<{
  opacity: SharedValue<number>;
  colors: ReturnType<typeof useAppTheme>["colors"];
}> = ({ opacity, colors }) => {
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return (
    <Animated.View style={[styles.row, style]}>
      <View style={[styles.avatar, { backgroundColor: colors.glass }]} />
      <View style={{ flex: 1 }}>
        <View
          style={[styles.line, { width: "45%", backgroundColor: colors.glass }]}
        />
        <View
          style={[
            styles.line,
            { width: "70%", backgroundColor: colors.glass, marginTop: 8 },
          ]}
        />
      </View>
    </Animated.View>
  );
};

const SkeletonLoader: React.FC<{ count?: number }> = ({ count = 8 }) => {
  const { colors } = useAppTheme();
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 700 }),
        withTiming(0.4, { duration: 700 }),
      ),
      -1,
      true,
    );
  }, [opacity]);

  return (
    <View>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonRow key={i} opacity={opacity} colors={colors} />
      ))}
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
  line: { height: 11, borderRadius: 6 },
});

export default SkeletonLoader;
