
import React, { useEffect, useState } from "react";
import { Dimensions, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { StatusItem } from "../types/status.types";
import StatusProgress from "./StatusProgress";
import StatusReaction from "./StatusReaction";
import { useStatusStore } from "../state/statusStore";
import { useAppTheme } from "@/theme/ThemeContext";

export default function StatusViewer({ items, initialIndex=0, onClose }: { items: StatusItem[]; initialIndex?: number; onClose:()=>void }) {
 const [index,setIndex]=useState(initialIndex); const [progress,setProgress]=useState(0); const [paused,setPaused]=useState(false);
 const {colors}=useAppTheme(); const mark=useStatusStore(s=>s.markViewed); const react=useStatusStore(s=>s.react);
 const current=items[index];
 useEffect(()=>{setProgress(0); if(!current)return; mark(current.id,{userId:"me",userName:"You",viewedAt:Date.now()});},[index,current?.id]);
 useEffect(()=>{if(paused||!current)return; const t=setInterval(()=>setProgress(p=>{if(p>=100){if(index<items.length-1){setIndex(index+1);return 0;} onClose();return 100;}return p+2;}),100);return()=>clearInterval(t)},[paused,index,current?.id,items.length,onClose]);
 if(!current)return null;
 return <View style={[styles.container,{backgroundColor:current.background||"#111"}]}>
  <StatusProgress count={items.length} activeIndex={index} progress={progress}/>
  {current.type==="image"&&current.mediaUri?<Image source={{uri:current.mediaUri}} style={styles.media}/>:current.type==="video"&&current.mediaUri?<View style={styles.video}><Text style={styles.videoText}>▶ Video status</Text><Text style={styles.caption}>Video preview • release media resources on exit</Text></View>:<Text style={[styles.text,{textAlign:current.textAlign||"center"}]}>{current.text}</Text>}
  <Pressable style={styles.left} onPress={()=>setIndex(Math.max(0,index-1))} onLongPress={()=>setPaused(true)} onPressOut={()=>setPaused(false)}/>
  <Pressable style={styles.right} onPress={()=>setIndex(Math.min(items.length-1,index+1))} onLongPress={()=>setPaused(true)} onPressOut={()=>setPaused(false)}/>
  <Pressable style={styles.close} onPress={onClose}><Text style={styles.closeText}>×</Text></Pressable>
  <View style={styles.bottom}><StatusReaction onReact={e=>react(current.id,e,"me")}/><Text style={styles.views}>{current.viewers.length} views</Text></View>
 </View>
}
const {width,height}=Dimensions.get("window");
const styles=StyleSheet.create({container:{flex:1,justifyContent:"center"},media:{width,height,resizeMode:"contain"},video:{alignItems:"center",justifyContent:"center",height:height*.7},videoText:{fontSize:48,color:"#fff"},caption:{color:"#ddd",marginTop:12},text:{fontSize:32,color:"#fff",padding:32},left:{position:"absolute",left:0,top:0,bottom:100,width:width*.35},right:{position:"absolute",right:0,top:0,bottom:100,width:width*.65},close:{position:"absolute",right:15,top:35},closeText:{fontSize:38,color:"#fff"},bottom:{position:"absolute",bottom:15,left:8,right:8},views:{color:"#fff",textAlign:"center",fontSize:12}});
