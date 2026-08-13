
import React from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { chats } from "@/data/chats";
import ChatInfoCard from "@/components/ChatInfoCard";
type Props=NativeStackScreenProps<RootStackParamList,"ChatInfo">;
export default function ChatInfoScreen({route,navigation}:Props){
 const chat=chats.find(c=>c.id===route.params.chatId); if(!chat)return null;
 const items=["Media, links and docs","Mute notifications","Wallpaper","Encryption","Starred messages","Call history","Settings","Export chat","Clear chat","Block contact","Delete chat"];
 return <ScrollView style={styles.root}><Pressable onPress={()=>navigation.goBack()}><Text style={styles.back}>‹ Back</Text></Pressable><ChatInfoCard name={chat.name} about="Hey there! I am using Chatterly." avatar={chat.avatar} mediaCount={24}/>{items.map(x=><Pressable key={x} style={styles.item} onPress={()=>x==="Starred messages"?navigation.navigate("StarredMessages"):x==="Call history"?navigation.navigate("CallHistory"):x==="Settings"?navigation.navigate("Settings"):Alert.alert(x,`${x} action is ready for backend integration.`)}><Text style={styles.itemText}>{x}</Text><Text style={styles.chev}>›</Text></Pressable>)}</ScrollView>;
}
const styles=StyleSheet.create({root:{flex:1,padding:16},back:{fontSize:18,marginTop:35,marginBottom:4},item:{flexDirection:"row",justifyContent:"space-between",paddingVertical:17,borderBottomWidth:StyleSheet.hairlineWidth,borderColor:"#ddd"},itemText:{fontSize:16},chev:{fontSize:22,color:"#888"}});
