
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
export default function ChatInfoCard({name,about,avatar,mediaCount=0}:{name:string;about:string;avatar:string;mediaCount?:number}) {
 return <View style={styles.card}><Image source={{uri:avatar}} style={styles.avatar}/><Text style={styles.name}>{name}</Text><Text style={styles.about}>{about}</Text><Text style={styles.count}>{mediaCount} shared media items</Text></View>;
}
const styles=StyleSheet.create({card:{alignItems:"center",padding:24},avatar:{width:96,height:96,borderRadius:48},name:{fontSize:20,fontWeight:"700",marginTop:12},about:{marginTop:5,color:"#777"},count:{marginTop:8,color:"#777"}});
