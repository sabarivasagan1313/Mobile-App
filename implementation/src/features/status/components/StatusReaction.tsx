
import React from "react";
import { ScrollView, TouchableOpacity, Text, View } from "react-native";
const EMOJIS=["❤️","😂","😮","😢","🙏","👍"];
export default function StatusReaction({onReact}:{onReact:(emoji:string)=>void}) {
 return <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{padding:8,gap:8}}>
  {EMOJIS.map(e=><TouchableOpacity key={e} onPress={()=>onReact(e)} style={{padding:8,backgroundColor:"rgba(0,0,0,.35)",borderRadius:20}}><Text style={{fontSize:22}}>{e}</Text></TouchableOpacity>)}
 </ScrollView>
}
