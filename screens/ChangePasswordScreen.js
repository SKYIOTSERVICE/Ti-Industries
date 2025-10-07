import React, { useState } from "react";
import { ScrollView, Text, View, TextInput, Button, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../ThemeContext";
import { auth } from "../firebase";
import { reauthenticateWithCredential, updatePassword, EmailAuthProvider, signOut } from "firebase/auth";

export default function ChangePasswordScreen() {
  const { themeStyles } = useTheme();
  const navigation = useNavigation();

  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const handleChangePassword = async () => {
    if (!oldPass || !newPass || !confirmPass) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }
    if (newPass !== confirmPass) {
      Alert.alert("Error", "New passwords do not match");
      return;
    }

    const user = auth.currentUser;
    if (!user || !user.email) {
      Alert.alert("Error", "No logged-in user found");
      return;
    }

    try {
      const credential = EmailAuthProvider.credential(user.email, oldPass);
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPass);
      Alert.alert("Success", "Password updated successfully. Please login again.");

      await signOut(auth);

      
      
    } catch (error) {
      console.error("Password update error:", error);
      Alert.alert("Error", error.message);
    }
  };

  return (
    <ScrollView style={themeStyles.container}>
      <Text style={themeStyles.header}>🔑 Change Password</Text>

      <View style={themeStyles.card}>
        <Text style={themeStyles.cardTitle}>Old Password</Text>
        <TextInput
          secureTextEntry
          value={oldPass}
          onChangeText={setOldPass}
          style={{ borderBottomWidth: 1, padding: 8, color: "#000" }}
        />
      </View>

      <View style={themeStyles.card}>
        <Text style={themeStyles.cardTitle}>New Password</Text>
        <TextInput
          secureTextEntry
          value={newPass}
          onChangeText={setNewPass}
          style={{ borderBottomWidth: 1, padding: 8, color: "#000" }}
        />
      </View>

      <View style={themeStyles.card}>
        <Text style={themeStyles.cardTitle}>Confirm Password</Text>
        <TextInput
          secureTextEntry
          value={confirmPass}
          onChangeText={setConfirmPass}
          style={{ borderBottomWidth: 1, padding: 8, color: "#000" }}
        />
      </View>

      <Button title="Update Password" onPress={handleChangePassword} />
    </ScrollView>
  );
}
