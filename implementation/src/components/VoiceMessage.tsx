
import React,{useState} from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "@/theme/ThemeContext";
export default function VoiceMessage({duration=0,uri}:{duration?:number;uri?:string}) {
 const {colors}=useAppTheme(); const [playing,setPlaying]=useState(false); const [speed,setSpeed]=useState<1|1.5|2>(1);
 return <View style={[styles.row,{backgroundColor:colors.glass}]}>
  <Pressable onPress={()=>setPlaying(!playing)} style={[styles.play,{backgroundColor:colors.primary}]}><Ionicons name={playing?"pause":"play"} size={18} color="#fff"/></Pressable>
  <View style={styles.wave}>{Array.from({length:22}).map((_,i)=><View key={i} style={[styles.bar,{height:8+(i%5)*4,backgroundColor:colors.primary}]}/>)}</View>
  <Text style={[styles.time,{color:colors.textDim}]}>{Math.floor(duration/60)}:{String(duration%60).padStart(2,"0")}</Text>
  <Pressable onPress={()=>setSpeed(speed===2?1:speed===1?1.5:2)}><Text style={[styles.speed,{color:colors.primary}]}>{speed}x</Text></Pressable>
 </View>;
}
const styles=StyleSheet.create({row:{flexDirection:"row",alignItems:"center",padding:8,borderRadius:12,minWidth:260},play:{width:36,height:36,borderRadius:18,alignItems:"center",justifyContent:"center"},wave:{flex:1,flexDirection:"row",alignItems:"center",gap:2,marginHorizontal:8},bar:{width:2,borderRadius:1},time:{fontSize:11},speed:{fontSize:11,fontWeight:"700",marginLeft:6}});
