import React from "react";
import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { useAppTheme } from "@/theme/ThemeContext";

interface Props {
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
}

const FloatingButton: React.FC<Props> = ({
  onPress,
  icon = "chatbubble-ellipses",
}) => {
  const { colors } = useAppTheme();
  const scale = useSharedValue(1);
  const rotate = useSharedValue(0);

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    scale.value = withSpring(0.85, { damping: 6 }, () => {
      scale.value = withSpring(1);
    });
    rotate.value = withTiming(rotate.value + 20, { duration: 250 });
    onPress();
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { rotate: `${rotate.value}deg` }],
  }));

  return (
    <Animated.View style={[styles.wrapper, animatedStyle]}>
      <Pressable
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={handlePress}
      >
        <Ionicons name={icon} size={24} color="#fff" />
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: { position: "absolute", right: 18, bottom: 22 },
  button: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
});

export default FloatingButton;
