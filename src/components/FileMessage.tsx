
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "@/theme/ThemeContext";
export default function FileMessage({name,size,onPress}:{name:string;size?:number;onPress?:()=>void}) {
 const {colors}=useAppTheme(); const kb=size?`${(size/1024).toFixed(1)} KB`:"File";
 return <Pressable onPress={onPress} style={[styles.box,{backgroundColor:colors.glass}]}>
   <View style={[styles.icon,{backgroundColor:colors.primary}]}><Ionicons name="document-text-outline" size={24} color="#fff"/></View>
   <View style={{flex:1}}><Text style={[styles.name,{color:colors.text}]} numberOfLines={2}>{name}</Text><Text style={[styles.meta,{color:colors.textDim}]}>{kb}</Text></View>
 </Pressable>;
}
const styles=StyleSheet.create({box:{flexDirection:"row",alignItems:"center",gap:10,padding:10,borderRadius:10,minWidth:220},icon:{width:42,height:42,borderRadius:8,alignItems:"center",justifyContent:"center"},name:{fontWeight:"600"},meta:{fontSize:11,marginTop:3}});
