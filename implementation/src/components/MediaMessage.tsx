
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "@/theme/ThemeContext";

interface Props { uri:string; kind:"image"|"video"; progress?:number; onPress?:()=>void; }
export default function MediaMessage({uri,kind,progress=1,onPress}:Props) {
  const {colors}=useAppTheme();
  return <Pressable onPress={onPress} style={styles.wrap}>
    <Image source={{uri}} style={styles.image} resizeMode="cover"/>
    {kind==="video" && <View style={styles.play}><Ionicons name="play" size={24} color="#fff"/></View>}
    {progress<1 && <View style={styles.overlay}><Text style={styles.progress}>{Math.round(progress*100)}%</Text></View>}
    <Text style={[styles.label,{color:colors.textDim}]}>{kind==="video"?"Video":"Photo"}</Text>
  </Pressable>;
}
const styles=StyleSheet.create({wrap:{width:220},image:{width:220,height:180,borderRadius:12},play:{position:"absolute",left:90,top:68,width:48,height:48,borderRadius:24,backgroundColor:"rgba(0,0,0,.55)",alignItems:"center",justifyContent:"center"},overlay:{...StyleSheet.absoluteFillObject,alignItems:"center",justifyContent:"center",backgroundColor:"rgba(0,0,0,.35)"},progress:{color:"#fff",fontWeight:"700"},label:{fontSize:11,marginTop:3}});
