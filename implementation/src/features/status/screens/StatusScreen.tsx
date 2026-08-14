
import React, { useMemo, useState } from "react";
import { FlatList, Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import StatusHeader from "../components/StatusHeader";
import StatusItem from "../components/StatusItem";
import { useStatus } from "../hooks/useStatus";
import { useAppTheme } from "@/theme/ThemeContext";

export default function StatusScreen(){
 const nav=useNavigation<any>(); const {colors}=useAppTheme(); const {active,recent,viewed}=useStatus(); const [showViewed,setShowViewed]=useState(false);
 const list=showViewed?viewed:recent; const my=active.filter(s=>s.ownerId==="me");
 return <SafeAreaView edges={["top"]} style={[styles.container,{backgroundColor:colors.bg}]}>
  <StatusHeader onCreate={()=>nav.navigate("CreateStatus")}/>
  <FlatList data={list} keyExtractor={i=>i.id} removeClippedSubviews initialNumToRender={8} windowSize={7}
   ListHeaderComponent={<><TouchableOpacity style={styles.my} onPress={()=>my[0]?nav.navigate("StatusViewer",{ids:my.map(x=>x.id)}):nav.navigate("CreateStatus")}><Text style={[styles.myTitle,{color:colors.text}]}>My status</Text><Text style={{color:colors.textDim}}>{my.length?"Tap to view your status":"Tap to add status update"}</Text></TouchableOpacity><View style={styles.section}><Text style={[styles.sectionTitle,{color:colors.textDim}]}>{showViewed?"Viewed updates":"Recent updates"}</Text><TouchableOpacity onPress={()=>setShowViewed(v=>!v)}><Text style={{color:colors.primary}}>{showViewed?"Recent":"Viewed"}</Text></TouchableOpacity></View></>}
   renderItem={({item})=><StatusItem item={item} onPress={()=>nav.navigate("StatusViewer",{ids:[item.id,...list.filter(x=>x.ownerId===item.ownerId).map(x=>x.id)]})}/>}
   ListEmptyComponent={<Text style={[styles.empty,{color:colors.textDim}]}>No status updates yet.</Text>}/>
 </SafeAreaView>
}
const styles=StyleSheet.create({container:{flex:1},my:{padding:16,borderBottomWidth:StyleSheet.hairlineWidth,borderBottomColor:"#aaa"},myTitle:{fontSize:17,fontWeight:"700",marginBottom:4},section:{padding:12,flexDirection:"row",justifyContent:"space-between"},sectionTitle:{fontSize:13,textTransform:"uppercase"},empty:{padding:30,textAlign:"center"}});
