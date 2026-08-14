import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "@/screens/auth/LoginScreen";
import OtpScreen from "@/screens/auth/OtpScreen";
import ProfileSetupScreen from "@/screens/auth/ProfileSetupScreen";

export type AuthStackParamList = {
  Login: undefined;
  Otp: undefined;
  ProfileSetup: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

/** Unauthenticated stack: Login -> OTP -> Profile Setup. New file, doesn't touch RootNavigator. */
const AuthNavigator: React.FC = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Otp" component={OtpScreen} />
    <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
  </Stack.Navigator>
);

export default AuthNavigator;
