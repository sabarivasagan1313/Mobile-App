import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useAppTheme } from "@/theme/ThemeContext";
import { useSearchStore } from "../state/searchStore";

export default function SearchResultsScreen(){
 const {colors}=useAppTheme(); const navigation=useNavigation<any>(); const route=useRoute<any>(); const result=useSearchStore(s=>s.results.find(x=>x.id===route.params?.resultId));
 return <View style={[styles.root,{backgroundColor:colors.bg}]}><Pressable onPress={()=>navigation.goBack()}><Text style={{color:colors.primary}}>‹ Back</Text></Pressable>{result?<><Text style={[styles.title,{color:colors.text}]}>{result.title}</Text><Text style={{color:colors.textDim}}>{result.subtitle}</Text><Text style={[styles.body,{color:colors.text}]}>{result.text}</Text>{result.chatId&&<Pressable onPress={()=>navigation.navigate("Chat",{chatId:result.chatId})} style={[styles.button,{backgroundColor:colors.primary}]}><Text style={styles.buttonText}>Open Chat</Text></Pressable>}</>:<Text style={{color:colors.textDim}}>Result unavailable.</Text>}</View>
}
const styles=StyleSheet.create({root:{flex:1,padding:20},title:{fontSize:22,fontWeight:"800",marginTop:30},body:{fontSize:16,marginTop:20,lineHeight:24},button:{padding:13,borderRadius:10,alignItems:"center",marginTop:25},buttonText:{color:"#fff",fontWeight:"800"}});
