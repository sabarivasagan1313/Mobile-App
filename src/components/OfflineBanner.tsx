
import React, {useEffect,useState} from "react";
import {Text,View,StyleSheet} from "react-native";
import {watchNetwork} from "@/services/reliabilityService";
export default function OfflineBanner(){const [online,setOnline]=useState(true);useEffect(()=>watchNetwork(setOnline),[]);if(online)return null;return <View style={styles.bar}><Text style={styles.text}>You're offline • Messages will sync when you're back online</Text></View>}
const styles=StyleSheet.create({bar:{padding:7,backgroundColor:"#b3261e"},text:{color:"#fff",textAlign:"center",fontSize:12,fontWeight:"600"}});
