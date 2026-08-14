
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
export default function ReactionBar({reactions={},onToggle}:{reactions?:Record<string,string[]>;onToggle?:(emoji:string)=>void}) {
 const entries=Object.entries(reactions);
 return <View style={styles.row}>{entries.map(([emoji,users])=><Pressable key={emoji} onPress={()=>onToggle?.(emoji)} style={styles.pill}><Text>{emoji}</Text><Text style={styles.count}>{users.length}</Text></Pressable>)}</View>;
}
const styles=StyleSheet.create({row:{flexDirection:"row",gap:4,marginTop:3},pill:{flexDirection:"row",alignItems:"center",gap:2,paddingHorizontal:7,paddingVertical:2,borderRadius:12,backgroundColor:"rgba(120,120,120,.18)"},count:{fontSize:11}});
