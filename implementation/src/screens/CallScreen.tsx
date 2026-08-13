
import React,{useEffect,useState} from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
type Props=NativeStackScreenProps<RootStackParamList,"Call">;
export default function CallScreen({route,navigation}:Props){
 const {contactName,kind,incoming}=route.params; const [seconds,setSeconds]=useState(0); const [muted,setMuted]=useState(false);
 useEffect(()=>{const t=setInterval(()=>setSeconds(s=>s+1),1000);return()=>clearInterval(t)},[]);
 return <View style={styles.root}><Text style={styles.kind}>{incoming?"Incoming":"Outgoing"} {kind} call</Text><Text style={styles.name}>{contactName}</Text><Text style={styles.timer}>{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,"0")}</Text><View style={styles.controls}><Pressable style={styles.circle} onPress={()=>setMuted(!muted)}><Ionicons name={muted?"mic-off":"mic"} size={24} color="#fff"/></Pressable><Pressable style={[styles.circle,{backgroundColor:"#e53935"}]} onPress={()=>navigation.goBack()}><Ionicons name="call" size={24} color="#fff"/></Pressable><Pressable style={styles.circle}><Ionicons name={kind==="video"?"videocam":"volume-high"} size={24} color="#fff"/></Pressable></View><Text style={styles.net}>● Good network • Bluetooth ready</Text></View>;
}
const styles=StyleSheet.create({root:{flex:1,backgroundColor:"#111",alignItems:"center",justifyContent:"center"},kind:{color:"#aaa"},name:{color:"#fff",fontSize:30,fontWeight:"700",marginTop:15},timer:{color:"#fff",fontSize:20,marginTop:8},controls:{flexDirection:"row",gap:24,position:"absolute",bottom:100},circle:{width:58,height:58,borderRadius:29,backgroundColor:"#333",alignItems:"center",justifyContent:"center"},net:{color:"#8bc34a",position:"absolute",bottom:50}});
