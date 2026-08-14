
import { AccessibilityInfo } from "react-native";
export async function isReduceMotionEnabled(){return AccessibilityInfo.isReduceMotionEnabled();}
export function announce(message:string){AccessibilityInfo.announceForAccessibility?.(message);}
