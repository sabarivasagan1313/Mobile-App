import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuthStore } from "@/state/authStore";

export default function ProfileSetupScreen() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const completeProfile = useAuthStore((s) => s.completeProfile);
  const user = useAuthStore((s) => s.user);

  const onSave = async () => {
    if (!name.trim()) {
      Alert.alert("Please enter your name");
      return;
    }
    setLoading(true);
    try {
      await completeProfile({ name: name.trim() });
      // authStore.status is already "authenticated" — App.tsx swaps to the main app automatically.
    } catch (e: any) {
      Alert.alert("Couldn't save profile", e?.message ?? "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Profile info</Text>
      <Text style={styles.subtitle}>Add your name to get started.</Text>
      {user?.avatar ? <Image source={{ uri: user.avatar }} style={styles.avatar} /> : null}
      <TextInput
        style={styles.input}
        placeholder="Your name"
        placeholderTextColor="#8696A0"
        value={name}
        onChangeText={setName}
        autoFocus
      />
      <TouchableOpacity style={styles.button} onPress={onSave} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Done</Text>}
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0B141A", padding: 24, justifyContent: "center" },
  title: { color: "#E9EDEF", fontSize: 22, fontWeight: "700", marginBottom: 8 },
  subtitle: { color: "#8696A0", fontSize: 14, marginBottom: 24 },
  avatar: { width: 96, height: 96, borderRadius: 48, alignSelf: "center", marginBottom: 24 },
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
