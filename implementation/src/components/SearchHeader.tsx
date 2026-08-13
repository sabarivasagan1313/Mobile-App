
import React from "react";
import { Pressable, StyleSheet, TextInput, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
export default function SearchHeader({value,onChangeText,count,index,onPrev,onNext,onClose}:{value:string;onChangeText:(v:string)=>void;count:number;index:number;onPrev:()=>void;onNext:()=>void;onClose:()=>void}) {
 return <View style={styles.row}><Pressable onPress={onClose}><Ionicons name="arrow-back" size={22}/></Pressable><TextInput autoFocus value={value} onChangeText={onChangeText} placeholder="Search messages" style={styles.input}/><Text>{count?`${index+1}/${count}`:"0/0"}</Text><Pressable onPress={onPrev}><Ionicons name="chevron-up" size={20}/></Pressable><Pressable onPress={onNext}><Ionicons name="chevron-down" size={20}/></Pressable></View>;
}
const styles=StyleSheet.create({row:{flexDirection:"row",alignItems:"center",gap:8,padding:8,borderBottomWidth:1,borderColor:"#ddd"},input:{flex:1,paddingVertical:6}});
