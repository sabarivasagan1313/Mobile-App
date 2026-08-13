import React from "react";
import { Image, Text, View } from "react-native";
import { SearchResult } from "../types/search.types";
export default function MediaResult({item}:{item:SearchResult}){return <View style={{padding:12}}>{item.mediaUri?<Image source={{uri:item.mediaUri}} style={{width:100,height:100}}/>:<Text>{item.title}</Text>}</View>}
