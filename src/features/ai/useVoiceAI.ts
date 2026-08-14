
import * as Speech from "expo-speech";
export const speakText=(text:string,rate=1)=>Speech.speak(text,{rate});
