
import { Platform } from "react-native";
export type Environment="development"|"staging"|"production";
export const APP_CONFIG={
 environment:(process.env.EXPO_PUBLIC_ENVIRONMENT as Environment|undefined)??(__DEV__?"development":"production"),
 apiBaseUrl:process.env.EXPO_PUBLIC_API_URL??"",
 socketUrl:process.env.EXPO_PUBLIC_SOCKET_URL??"",
 minimumSupportedVersion:process.env.EXPO_PUBLIC_MIN_VERSION??"1.0.0",
 forceUpdate:false,
 maintenanceMode:false,
 platform:Platform.OS,
 featureFlags:{
   offlineFirst:true,e2ee:true,status:true,advancedNotifications:true,analytics:true,
 },
};
export function isFeatureEnabled(name:keyof typeof APP_CONFIG.featureFlags){return APP_CONFIG.featureFlags[name];}
