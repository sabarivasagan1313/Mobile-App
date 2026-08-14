
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
type Props=NativeStackScreenProps<RootStackParamList,"MediaViewer">;
export default function MediaViewerScreen({route,navigation}:Props){
 const {uri,name}=route.params;
 return <View style={styles.root}><Pressable style={styles.close} onPress={()=>navigation.goBack()}><Text style={styles.x}>×</Text></Pressable><Image source={{uri}} style={styles.image} resizeMode="contain"/>{name&&<Text style={styles.name}>{name}</Text>}</View>;
}
const styles=StyleSheet.create({root:{flex:1,backgroundColor:"#000",justifyContent:"center",alignItems:"center"},image:{width:"100%",height:"80%"},close:{position:"absolute",top:50,right:20,zIndex:2},x:{fontSize:36,color:"#fff"},name:{color:"#fff",position:"absolute",bottom:40}});
