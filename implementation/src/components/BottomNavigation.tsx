import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useAppTheme } from "@/theme/ThemeContext";
import { typography } from "@/theme/theme";

const TAB_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  Chats: "chatbubble-ellipses",
  Updates: "sync-circle",
  Communities: "people-circle",
  Calls: "call",
};

const BottomNavigation: React.FC<BottomTabBarProps> = ({
  state,
  navigation,
}) => {
  const { colors } = useAppTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.bgElevated, borderTopColor: colors.divider },
      ]}
    >
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const iconName = TAB_ICONS[route.name] ?? "ellipse";

        return (
          <Pressable
            key={route.key}
            style={styles.tab}
            onPress={() => {
              if (!isFocused) navigation.navigate(route.name);
            }}
          >
            <Ionicons
              name={
                isFocused
                  ? iconName
                  : (`${iconName}-outline` as keyof typeof Ionicons.glyphMap)
              }
              size={23}
              color={isFocused ? colors.primary : colors.textFaint}
            />
            <Text
              style={[
                styles.label,
                { color: isFocused ? colors.primary : colors.textFaint },
              ]}
            >
              {route.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 8,
    paddingBottom: 22,
  },
  tab: { flex: 1, alignItems: "center", gap: 3 },
  label: { ...typography.tiny, fontWeight: "600" },
});

export default BottomNavigation;
