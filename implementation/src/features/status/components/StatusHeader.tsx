
import React from "react";
import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "@/theme/ThemeContext";

export default function StatusHeader({ title="Updates", onCreate }: { title?: string; onCreate:()=>void }) {
 const {colors}=useAppTheme();
 return <View style={[styles.header,{backgroundColor:colors.headerBg}]}>
  <Text style={[styles.title,{color:colors.text}]}>{title}</Text>
  <TouchableOpacity onPress={onCreate} accessibilityLabel="Create status"><Ionicons name="add-circle-outline" size={28} color={colors.text}/></TouchableOpacity>
 </View>
}
const styles=StyleSheet.create({header:{paddingHorizontal:16,paddingVertical:12,flexDirection:"row",justifyContent:"space-between",alignItems:"center"},title:{fontSize:22,fontWeight:"700"}});
