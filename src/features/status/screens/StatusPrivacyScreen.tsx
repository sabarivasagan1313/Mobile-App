
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { useStatusStore } from "../state/statusStore";
export default function StatusPrivacyScreen(){
 const privacy=useStatusStore(s=>s.privacy); const set=useStatusStore(s=>s.setPrivacy);
 const options=[["contacts","My Contacts"],["contacts_except","My Contacts Except..."],["only_share","Only Share With..."]] as const;
 return <SafeAreaView style={{flex:1}}><View style={{padding:20}}><Text style={{fontSize:24,fontWeight:"700",marginBottom:20}}>Status privacy</Text>{options.map(([mode,label])=><TouchableOpacity key={mode} onPress={()=>{set({mode,contactIds:[]});if(mode!=="contacts")Alert.alert(label,"Contact selection is ready for API/contact-store integration.");}} style={{paddingVertical:18}}><Text style={{fontSize:17}}>{label}</Text><Text style={{color:"#777"}}>{privacy.mode===mode?"Selected":""}</Text></TouchableOpacity>)}</View></SafeAreaView>
}
