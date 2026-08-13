
import React,{useEffect,useRef,useState} from "react";
import { Alert, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AudioModule, RecordingPresets, setAudioModeAsync, useAudioRecorder, useAudioRecorderState } from "expo-audio";
import { pickGallery,pickDocument,takeCameraPhoto } from "@/services/mediaPicker";
import { MediaAttachment } from "@/types/task56";

export default function MediaComposer({visible,onClose,onSelected}:{visible:boolean;onClose:()=>void;onSelected:(a:MediaAttachment)=>void}) {
 const [recording,setRecording]=useState(false); const recorder=useAudioRecorder(RecordingPresets.HIGH_QUALITY); const state=useAudioRecorderState(recorder);
 useEffect(()=>{AudioModule.requestRecordingPermissionsAsync().catch(()=>{}); setAudioModeAsync({playsInSilentMode:true,allowsRecording:true}).catch(()=>{});},[]);
 const choose=async(fn:()=>Promise<MediaAttachment|null>)=>{try{const a=await fn();if(a)onSelected(a);onClose()}catch(e){Alert.alert("Permission required",e instanceof Error?e.message:"Unable to select media")}};
 const start=async()=>{try{await recorder.prepareToRecordAsync();recorder.record();setRecording(true)}catch{Alert.alert("Recording unavailable","Microphone permission or native audio support is required.")}};
 const stop=async()=>{try{await recorder.stop(); if(recorder.uri)onSelected({kind:"audio",uri:recorder.uri,name:"Voice message.m4a",mimeType:"audio/m4a",durationMs:state.durationMillis,uploadState:"queued",progress:0});setRecording(false);onClose()}catch{setRecording(false)}};
 return <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}><Pressable style={styles.back} onPress={onClose}><View style={styles.sheet}><Text style={styles.title}>Share with chat</Text><View style={styles.grid}>{[["Camera","camera",()=>choose(takeCameraPhoto)],["Gallery","images",()=>choose(pickGallery)],["Document","document-text",()=>choose(pickDocument)],["Location","location",()=>Alert.alert("Location","Location picker placeholder")]].map(([label,icon,fn])=><Pressable key={label as string} style={styles.action} onPress={fn as any}><Ionicons name={icon as any} size={28} color="#128c7e"/><Text>{label}</Text></Pressable>)}</View><Pressable style={styles.record} onPress={recording?stop:start}><Ionicons name={recording?"stop":"mic"} size={24} color="#fff"/><Text style={styles.recordText}>{recording?"Release to send":"Hold / tap to record voice"}</Text></Pressable></View></Pressable></Modal>
}
const styles=StyleSheet.create({back:{flex:1,backgroundColor:"rgba(0,0,0,.45)",justifyContent:"flex-end"},sheet:{backgroundColor:"#fff",borderTopLeftRadius:22,borderTopRightRadius:22,padding:20},title:{fontSize:18,fontWeight:"700",marginBottom:16},grid:{flexDirection:"row",flexWrap:"wrap",gap:14},action:{width:"44%",padding:16,borderRadius:12,backgroundColor:"#f3f3f3",alignItems:"center",gap:7},record:{marginTop:14,padding:14,borderRadius:12,backgroundColor:"#128c7e",flexDirection:"row",justifyContent:"center",gap:10},recordText:{color:"#fff",fontWeight:"700"}});
