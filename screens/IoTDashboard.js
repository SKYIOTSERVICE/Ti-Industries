import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../ThemeContext";

export default function IoTDashboard({ navigation }) {
  const { themeStyles } = useTheme();

  const devices = [
    { title:"Living Room Thermostat", value:"21°C", sub:"Humidity: 45%", icon:"thermometer" },
    { title:"Kitchen Lights", value:"On", sub:"Brightness: 80%", icon:"lightbulb-on-outline" },
    { title:"Security Camera", value:"Online", sub:"Live Feed", icon:"cctv" }
  ];

  return (
    <ScrollView style={themeStyles.container}>
      <Text style={themeStyles.header}>IoT Dashboard</Text>
      {devices.map((device, i) => (
        <TouchableOpacity
          key={i}
          style={themeStyles.card}
          onPress={() => navigation.navigate("Details", device)}
        >
          <View style={themeStyles.cardHeader}>
            <Text style={themeStyles.cardTitle}>{device.title}</Text>
            <MaterialCommunityIcons name={device.icon} size={20} color="#bbb" />
          </View>
          <Text style={themeStyles.value}>{device.value}</Text>
          <Text style={themeStyles.subText}>{device.sub}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
