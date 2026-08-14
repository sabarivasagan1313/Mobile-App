import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppTheme } from "@/theme/ThemeContext";

type Props = {
  reactions?: Record<string, number>;
  onReact?: (emoji: string) => void;
  onSelect?: (emoji: string) => void;
};

const EMOJIS = ["👍", "❤️", "😂", "😮", "😢", "🔥"];

export default function UpdateReaction({ reactions = {}, onReact, onSelect }: Props) {
  const { colors } = useAppTheme();
  const handle = onReact || onSelect || (() => undefined);
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {EMOJIS.map((e) => (
          <Pressable key={e} onPress={() => handle(e)} style={styles.emojiBtn}>
            <Text style={{ fontSize: 18 }}>{e}</Text>
          </Pressable>
        ))}
      </View>
      {Object.keys(reactions).length > 0 ? (
        <View style={styles.counts}>
          {Object.entries(reactions).map(([e, n]) => (
            <Text key={e} style={[styles.count, { color: colors.textDim }]}>
              {e} {n}
            </Text>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 8 },
  row: { flexDirection: "row", gap: 6 },
  emojiBtn: { padding: 4 },
  counts: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 4 },
  count: { fontSize: 12, fontWeight: "600" },
});
