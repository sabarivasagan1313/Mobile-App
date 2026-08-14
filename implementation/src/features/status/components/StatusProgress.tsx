
import React from "react";
import { View, StyleSheet } from "react-native";
import { useAppTheme } from "@/theme/ThemeContext";

export default function StatusProgress({ count, activeIndex, progress }: { count: number; activeIndex: number; progress: number }) {
  const { colors } = useAppTheme();
  return <View style={styles.row}>{Array.from({ length: count }).map((_, i) =>
    <View key={i} style={[styles.track, { backgroundColor: "rgba(255,255,255,.35)" }]}>
      <View style={[styles.fill, { width: `${i < activeIndex ? 100 : i === activeIndex ? progress : 0}%`, backgroundColor: colors.primary }]} />
    </View>
  )}</View>;
}
const styles=StyleSheet.create({row:{position:"absolute",top:12,left:8,right:8,flexDirection:"row",gap:3,zIndex:2},track:{height:3,flex:1,borderRadius:3,overflow:"hidden"},fill:{height:"100%",borderRadius:3}});
