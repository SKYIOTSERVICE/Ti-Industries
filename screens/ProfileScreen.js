import React, { useState, useEffect } from "react";
import { ScrollView, Text, View, Switch, TouchableOpacity } from "react-native";
import { useTheme } from "../ThemeContext";
import { auth, db } from "../firebase";
import { ref, onValue } from "firebase/database";

export default function ProfileScreen({ navigation }) {
  const { darkMode, setDarkMode, themeStyles } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const userId = auth.currentUser.uid;
    const userRef = ref(db, "users/" + userId);
    const unsubscribe = onValue(userRef, (snapshot) => {
      setProfile(snapshot.val());
    });
    return () => unsubscribe();
  }, []);

  return (
    <ScrollView style={themeStyles.container}>
      <Text style={themeStyles.header}>👤 Profile Details</Text>
      {profile && (
        <View style={themeStyles.card}>
          <Text style={themeStyles.cardTitle}>Name: {profile.firstName} {profile.lastName}</Text>
          <Text style={themeStyles.subText}>Email: {profile.email}</Text>
          <Text style={themeStyles.subText}>Phone: +91 {profile.phone}</Text>
        </View>
      )}

      <Text style={[themeStyles.header, { marginTop: 20 }]}>⚙️ Settings</Text>
      <View style={themeStyles.settingRow}>
        <Text style={themeStyles.cardTitle}>Notifications</Text>
        <Switch value={notifications} onValueChange={setNotifications} trackColor={{false:"#475569",true:"#38bdf8"}} thumbColor={darkMode?"#fff":"#f1f5f9"} />
      </View>
      <View style={themeStyles.settingRow}>
        <Text style={themeStyles.cardTitle}>Dark Mode</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} trackColor={{false:"#475569",true:"#38bdf8"}} thumbColor={darkMode?"#fff":"#f1f5f9"} />
      </View>
      <TouchableOpacity style={themeStyles.settingRow} onPress={() => navigation.navigate("ChangePassword")}>
        <Text style={themeStyles.cardTitle}>Change Password</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
