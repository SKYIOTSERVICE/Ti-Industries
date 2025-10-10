import React, { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTheme } from "../ThemeContext";

export default function NotificationsScreen() {
  const { themeStyles } = useTheme();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const loadNotifications = async () => {
      const saved = await AsyncStorage.getItem("notifications");
      if (saved) {
        const notifArray = JSON.parse(saved);
        setNotifications(notifArray);

        // Clear notifications after reading
        await AsyncStorage.removeItem("notifications");
      }
    };

    loadNotifications();
  }, []);

  return (
    <ScrollView style={themeStyles.container}>
      <Text style={themeStyles.header}>🔔 Notifications</Text>

      {notifications.length === 0 ? (
        <Text style={[themeStyles.subText, { textAlign: "center", marginTop: 20 }]}>
          No new notifications
        </Text>
      ) : (
        notifications.map((item) => (
          <View key={item.id} style={themeStyles.card}>
            <Text style={themeStyles.cardTitle}>{item.text}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}
