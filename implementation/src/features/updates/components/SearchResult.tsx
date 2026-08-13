import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Channel } from "../types/updates.types";
import { useAppTheme } from "@/theme/ThemeContext";

export default function SearchResult({ channel, onPress }: { channel: Channel; onPress: () => void }) {
  const { colors } = useAppTheme();
  return <Pressable onPress={onPress} style={styles.row}>
    <Image source={{uri:channel.avatar}} style={styles.avatar}/>
    <View style={{flex:1}}>
      <Text style={[styles.name,{color:colors.text}]}>{channel.name} {channel.verified ? "✓" : ""}</Text>
      <Text style={[styles.sub,{color:colors.textDim}]} numberOfLines={2}>@{channel.username} · {channel.description}</Text>
    </View>
  </Pressable>;
}
const styles=StyleSheet.create({row:{flexDirection:"row",padding:14,alignItems:"center"},avatar:{width:48,height:48,borderRadius:24,marginRight:12},name:{fontSize:16,fontWeight:"700"},sub:{fontSize:12,marginTop:3}});
