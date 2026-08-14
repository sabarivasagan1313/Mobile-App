
import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { contacts } from "@/data/contacts";
type Props=NativeStackScreenProps<RootStackParamList,"Forward">;
export default function ForwardScreen({route,navigation}:Props){
 return <View style={styles.root}><Text style={styles.title}>Forward message</Text><Text style={styles.sub}>{route.params.messageIds.length} message(s) selected</Text><FlatList data={contacts} keyExtractor={x=>x.id} renderItem={({item})=><Pressable style={styles.row} onPress={()=>navigation.goBack()}><Text style={styles.avatar}>{item.name.slice(0,1)}</Text><Text style={styles.name}>{item.name}</Text><Text style={styles.forward}>Forward</Text></Pressable>}/></View>;
}
const styles=StyleSheet.create({root:{flex:1,padding:20},title:{fontSize:22,fontWeight:"700",marginTop:30},sub:{color:"#777",marginBottom:12},row:{flexDirection:"row",alignItems:"center",paddingVertical:12,gap:12},avatar:{width:44,height:44,borderRadius:22,textAlign:"center",paddingTop:12,backgroundColor:"#ddd"},name:{flex:1,fontSize:16},forward:{color:"#128c7e"}});
