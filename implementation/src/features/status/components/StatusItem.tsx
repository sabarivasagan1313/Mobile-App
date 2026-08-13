
import React from "react";
import { Image, Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { StatusItem as Status } from "../types/status.types";
import { useAppTheme } from "@/theme/ThemeContext";

export default function StatusItem({ item, onPress }: { item: Status; onPress: () => void }) {
 const {colors}=useAppTheme();
 return <TouchableOpacity style={styles.row} onPress={onPress} accessibilityRole="button">
   <View style={[styles.ring,{borderColor:item.viewed?colors.textFaint:colors.primary}]}>
    {item.ownerAvatar ? <Image source={{uri:item.ownerAvatar}} style={styles.avatar}/> : <View style={[styles.avatar,{backgroundColor:colors.bgElevated}]}/>}
   </View>
   <View style={{flex:1,marginLeft:12}}>
    <Text style={[styles.name,{color:colors.text}]}>{item.ownerName}</Text>
    <Text style={[styles.meta,{color:colors.textDim}]}>{new Date(item.createdAt).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}</Text>
   </View>
   {!item.viewed && <Ionicons name="ellipse" size={8} color={colors.primary}/>}
 </TouchableOpacity>
}
const styles=StyleSheet.create({row:{flexDirection:"row",alignItems:"center",padding:12},ring:{width:58,height:58,borderRadius:29,borderWidth:2,alignItems:"center",justifyContent:"center"},avatar:{width:50,height:50,borderRadius:25},name:{fontSize:16,fontWeight:"600"},meta:{fontSize:12,marginTop:3}});
