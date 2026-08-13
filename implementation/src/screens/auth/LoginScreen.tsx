import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuthStore } from "@/state/authStore";

export default function LoginScreen({ navigation }: any) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const requestOtp = useAuthStore((s) => s.requestOtp);

  const onContinue = async () => {
    if (phone.trim().length < 7) {
      Alert.alert("Enter a valid phone number");
      return;
    }
    setLoading(true);
    try {
      await requestOtp(phone.trim());
      navigation.navigate("Otp");
    } catch (e: any) {
      Alert.alert("Couldn't send code", e?.message ?? "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Enter your phone number</Text>
      <Text style={styles.subtitle}>WhatsApp Clone will send an SMS to verify your number.</Text>
      <TextInput
        style={styles.input}
        placeholder="+1 555 000 0000"
        placeholderTextColor="#8696A0"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
        autoFocus
      />
      <TouchableOpacity style={styles.button} onPress={onContinue} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Continue</Text>}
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
    fontSize: 18,
    paddingVertical: 10,
    marginBottom: 32,
  },
  button: { backgroundColor: "#00A884", borderRadius: 8, paddingVertical: 14, alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
