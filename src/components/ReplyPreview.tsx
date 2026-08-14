
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Message } from "@/types";
import { useAppTheme } from "@/theme/ThemeContext";
export default function ReplyPreview({message}:{message:Message}) {
 const {colors}=useAppTheme();
 return <View style={[styles.row,{backgroundColor:colors.glass,borderLeftColor:colors.primary}]}><Text style={[styles.name,{color:colors.primary}]}>{message.senderName}</Text><Text style={[styles.text,{color:colors.textDim}]} numberOfLines={1}>{message.text || message.fileName || "Media message"}</Text></View>;
}
const styles=StyleSheet.create({row:{borderLeftWidth:3,padding:6,paddingLeft:8,borderRadius:5,marginBottom:4},name:{fontWeight:"700",fontSize:11},text:{fontSize:11,marginTop:2}});
