import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, TextInput, View } from "react-native";
import { useAppTheme } from "@/theme/ThemeContext";

export default function SearchBar({value,onChangeText,placeholder="Search"}:{value:string;onChangeText:(v:string)=>void;placeholder?:string}) {
 const {colors}=useAppTheme();
 return <View style={[styles.wrap,{backgroundColor:colors.bgElevated}]}>
   <Ionicons name="search" size={19} color={colors.textDim}/>
   <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={colors.textFaint} style={[styles.input,{color:colors.text}]}/>
 </View>
}
const styles=StyleSheet.create({wrap:{margin:12,borderRadius:22,paddingHorizontal:13,height:44,flexDirection:"row",alignItems:"center"},input:{flex:1,marginLeft:8,fontSize:15}});
