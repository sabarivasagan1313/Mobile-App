import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SearchResult as Result } from "../types/search.types";
import { useAppTheme } from "@/theme/ThemeContext";

function highlight(text:string,q:string){
  if(!q.trim()) return text;
  const escaped=q.replace(/[.*+?^${}()|[\\]\\\\]/g,"\\\\$&");
  return text.split(new RegExp(`(${escaped})`,"ig")).map((p,i)=>p.toLowerCase()===q.toLowerCase()?`【${p}】`:p).join("");
}

export default React.memo(function SearchResult({item,query,onPress}:{item:Result;query:string;onPress:()=>void}) {
 const {colors}=useAppTheme();
 return <Pressable onPress={onPress} style={styles.row}>
   <View style={[styles.icon,{backgroundColor:colors.bgElevated}]}><Text>{item.kind==="documents"?"📄":item.kind==="links"?"🔗":item.kind==="messages"?"💬":"•"}</Text></View>
   <View style={{flex:1}}>
     <Text style={[styles.title,{color:colors.text}]}>{highlight(item.title,query)}</Text>
     <Text numberOfLines={2} style={[styles.sub,{color:colors.textDim}]}>{highlight(item.subtitle,query)}</Text>
     <Text style={[styles.time,{color:colors.textFaint}]}>{new Date(item.timestamp).toLocaleString()}</Text>
   </View>
 </Pressable>
});
const styles=StyleSheet.create({row:{flexDirection:"row",padding:14,alignItems:"center"},icon:{width:42,height:42,borderRadius:10,alignItems:"center",justifyContent:"center",marginRight:12},title:{fontSize:15,fontWeight:"700"},sub:{fontSize:13,marginTop:3},time:{fontSize:10,marginTop:4}});
