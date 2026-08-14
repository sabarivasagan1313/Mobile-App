
import React, { useState } from "react";
import { Alert, Image, Text, TextInput, TouchableOpacity, View, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAppTheme } from "@/theme/ThemeContext";
import { captureStatusMedia, createLocalStatus, pickStatusMedia, uploadStatusWithProgress } from "../services/statusService";
import { useStatusStore } from "../state/statusStore";

export default function StatusComposer() {
 const nav=useNavigation<any>(); const {colors}=useAppTheme(); const add=useStatusStore(s=>s.addStatus);
 const [text,setText]=useState(""); const [media,setMedia]=useState<{uri:string;type:"image"|"video"}|null>(null); const [bg,setBg]=useState("#075e54");
 const create=async()=>{if(!text.trim()&&!media){Alert.alert("Add content","Enter text or select media.");return;}
  const status=createLocalStatus({ownerId:"me",ownerName:"My status",ownerAvatar:"https://i.pravatar.cc/150?img=8",type:media?.type??"text",text:text.trim()||undefined,mediaUri:media?.uri,background:bg,textAlign:"center"});
  add(status); try{await uploadStatusWithProgress(status, p=>useStatusStore.getState().updateUpload(status.id,p,p===100?"ready":"uploading"));}catch{}
  nav.goBack();
 };
 return <View style={[styles.container,{backgroundColor:bg}]}>
  {media&&<Image source={{uri:media.uri}} style={styles.preview}/>}
  <TextInput value={text} onChangeText={setText} placeholder="Type a status" placeholderTextColor="#ddd" multiline style={styles.input}/>
  <View style={styles.actions}>
   {["#075e54","#6a1b9a","#1565c0","#ef6c00","#424242"].map(c=><TouchableOpacity key={c} onPress={()=>setBg(c)} style={[styles.color,{backgroundColor:c}]}/>)}
  </View>
  <View style={styles.bottom}>
   <TouchableOpacity onPress={async()=>{try{const a=await pickStatusMedia("image");if(a)setMedia({uri:a.uri,type:"image"});}catch(e){Alert.alert("Permission required","Please allow media access.")}}}><Text style={styles.button}>Gallery</Text></TouchableOpacity>
   <TouchableOpacity onPress={async()=>{try{const a=await captureStatusMedia("image");if(a)setMedia({uri:a.uri,type:"image"});}catch{Alert.alert("Permission required","Please allow camera access.")}}}><Text style={styles.button}>Camera</Text></TouchableOpacity>
   <TouchableOpacity onPress={async()=>{try{const a=await pickStatusMedia("video");if(a)setMedia({uri:a.uri,type:"video"});}catch{Alert.alert("Permission required","Please allow media access.")}}}><Text style={styles.button}>Video</Text></TouchableOpacity>
   <TouchableOpacity onPress={create} style={styles.send}><Text style={styles.button}>Post</Text></TouchableOpacity>
  </View>
 </View>
}
const styles=StyleSheet.create({container:{flex:1,padding:20,justifyContent:"center"},preview:{width:"100%",height:280,resizeMode:"contain",marginBottom:20},input:{color:"#fff",fontSize:24,textAlign:"center",minHeight:140},actions:{flexDirection:"row",justifyContent:"center",gap:12,marginVertical:18},color:{width:30,height:30,borderRadius:15},bottom:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},button:{color:"#fff",fontWeight:"700",padding:10},send:{backgroundColor:"rgba(0,0,0,.3)",borderRadius:22}});
