import React from "react";
import { Image, Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { ChannelUpdate as ChannelUpdateType } from "../types/updates.types";
import { useAppTheme } from "@/theme/ThemeContext";
import { formatUpdateTime } from "../utils/updateFormatters";

type Props = {
  update?: ChannelUpdateType;
  item?: ChannelUpdateType;
  onReact?: (emoji: string) => void;
};

export default function ChannelUpdate({ update, item }: Props) {
  const data = update || item;
  const { colors } = useAppTheme();
  if (!data) return null;
  return (
    <View>
      <Text style={{ color: colors.textFaint, fontSize: 11, marginBottom: 6 }}>
        {formatUpdateTime(data.timestamp)}
        {data.forwarded ? " · Forwarded" : ""}
      </Text>
      {data.text ? <Text style={[styles.text, { color: colors.text }]}>{data.text}</Text> : null}
      {data.type === "image" && data.mediaUri ? (
        <Image source={{ uri: data.mediaUri }} style={styles.image} />
      ) : null}
      {data.type === "video" && data.mediaUri ? (
        <View style={[styles.video, { backgroundColor: colors.glass }]}>
          <Text style={{ color: colors.text }}>🎬 Video update</Text>
          <Text style={{ color: colors.textDim, fontSize: 12 }}>{data.mediaUri}</Text>
        </View>
      ) : null}
      {data.link ? (
        <Pressable
          onPress={() => void Linking.openURL(data.link!)}
          style={[styles.linkBox, { borderColor: colors.divider }]}
        >
          <Text style={{ color: colors.primary, fontWeight: "700" }}>{data.linkTitle || "Link"}</Text>
          <Text style={{ color: colors.textDim }} numberOfLines={1}>
            {data.link}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  text: { fontSize: 15, lineHeight: 21 },
  image: { width: "100%", height: 180, borderRadius: 12, marginTop: 8 },
  video: { marginTop: 8, padding: 14, borderRadius: 12 },
  linkBox: { marginTop: 8, padding: 12, borderRadius: 10, borderWidth: 1 },
});
