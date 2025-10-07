import React from "react";
import { ScrollView, Text, View } from "react-native";
import { useTheme } from "../ThemeContext";

export default function NotificationsScreen() {
  const { themeStyles } = useTheme();

  const notifications = [
    { id: 1, text: "Thermostat temperature updated to 21°C" },
    { id: 2, text: "Kitchen lights turned ON" },
    { id: 3, text: "Security camera is now online" },
    { id: 4, text: "Privacy mode enabled" },
  ];

  return (
    <ScrollView style={themeStyles.container}>
      <Text style={themeStyles.header}>🔔 Notifications</Text>
      {notifications.map((item) => (
        <View key={item.id} style={themeStyles.card}>
          <Text style={themeStyles.cardTitle}>{item.text}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
