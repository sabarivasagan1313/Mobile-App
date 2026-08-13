
import React,{useMemo,useState} from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { generateMessages } from "@/data/messages";
import SearchHeader from "@/components/SearchHeader";
type Props=NativeStackScreenProps<RootStackParamList,"ChatSearch">;
export default function ChatSearchScreen({route,navigation}:Props){
 const [q,setQ]=useState(""); const [index,setIndex]=useState(0); const all=useMemo(()=>generateMessages(route.params.chatId),[route.params.chatId]);
 const results=useMemo(()=>q.trim()?all.filter(m=>(m.text||"").toLowerCase().includes(q.toLowerCase())):[],[all,q]);
 const move=(delta:number)=>setIndex(i=>results.length?Math.max(0,Math.min(results.length-1,i+delta)):0);
 return <View style={styles.root}><SearchHeader value={q} onChangeText={v=>{setQ(v);setIndex(0)}} count={results.length} index={index} onPrev={()=>move(-1)} onNext={()=>move(1)} onClose={()=>navigation.goBack()}/><FlatList data={results} keyExtractor={m=>m.id} renderItem={({item})=><View style={styles.row}><Text>{new Date(item.timestamp).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}</Text><Text style={styles.text}>{item.text}</Text></View>}/></View>;
}
const styles=StyleSheet.create({root:{flex:1,paddingTop:35},row:{padding:14,borderBottomWidth:StyleSheet.hairlineWidth,borderColor:"#ddd"},text:{marginTop:4,fontSize:15}});
