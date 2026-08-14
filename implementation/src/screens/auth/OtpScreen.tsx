import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuthStore } from "@/state/authStore";

export default function OtpScreen({ navigation }: any) {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const verifyOtp = useAuthStore((s) => s.verifyOtp);
  const pendingPhone = useAuthStore((s) => s.pendingPhone);

  const onVerify = async () => {
    setLoading(true);
    try {
      const { isNewUser } = await verifyOtp(otp.trim());
      if (isNewUser) navigation.navigate("ProfileSetup");
      // else: authStore.status flips to "authenticated" and App.tsx swaps to the main app automatically
    } catch (e: any) {
      Alert.alert("Verification failed", e?.message ?? "Please check the code and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Verify your number</Text>
      <Text style={styles.subtitle}>
        Enter the 6-digit code sent to {pendingPhone}. (Mock mode: any 6 digits work, e.g. 123456.)
      </Text>
      <TextInput
        style={styles.input}
        placeholder="123456"
        placeholderTextColor="#8696A0"
        keyboardType="number-pad"
        maxLength={6}
        value={otp}
        onChangeText={setOtp}
        autoFocus
      />
      <TouchableOpacity style={styles.button} onPress={onVerify} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Verify</Text>}
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0B141A", padding: 24, justifyContent: "center" },
  title: { color: "#E9EDEF", fontSize: 22, fontWeight: "700", marginBottom: 8 },
  subtitle: { color: "#8696A0", fontSize: 14, marginBottom: 24 },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#00A884",
    color: "#E9EDEF",
    fontSize: 24,
    letterSpacing: 8,
    paddingVertical: 10,
    marginBottom: 32,
  },
  button: { backgroundColor: "#00A884", borderRadius: 8, paddingVertical: 14, alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
