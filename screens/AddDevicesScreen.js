import React, { useState, useEffect } from "react";
import { ScrollView, Text, TouchableOpacity, View, Button } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../ThemeContext";

export default function AddDevicesScreen({ navigation }) {
  const { themeStyles } = useTheme();
  const [selectedDevices, setSelectedDevices] = useState([]);
  const availableDevices = [
    { name: "Living Room Thermostat", value: "21°C", sub: "Humidity: 45%", icon: "thermometer", progress: 50, isOn: true },
    { name: "Kitchen Lights", value: "On", sub: "Brightness: 80%", icon: "lightbulb-on-outline", progress: 75, isOn: true },
    { name: "Security Camera", value: "Online", sub: "Live Feed", icon: "cctv", progress: 90, isOn: true },
    { name: "Smart Door Lock", value: "Locked", sub: "Status: Secure", icon: "lock", progress: 100, isOn: false },
    { name: "Garden Sprinkler", value: "Off", sub: "Watering schedule", icon: "watering-can", progress: 30, isOn: false },
  ];

  const toggleSelect = (device) => {
    if (selectedDevices.find((d) => d.name === device.name)) {
      setSelectedDevices(selectedDevices.filter((d) => d.name !== device.name));
    } else {
      setSelectedDevices([...selectedDevices, device]);
    }
  };

  const saveDevices = async () => {
    const savedDevices = await AsyncStorage.getItem("devices");
    let devices = savedDevices ? JSON.parse(savedDevices) : [];
    
    // Avoid duplicates
    selectedDevices.forEach((d) => {
      if (!devices.find((item) => item.name === d.name)) {
        devices.push(d);
      }
    });

    await AsyncStorage.setItem("devices", JSON.stringify(devices));
    navigation.goBack(); // return to dashboard
  };

  return (
    <ScrollView style={themeStyles.container}>
      <Text style={themeStyles.header}>➕ Add Devices</Text>

      {availableDevices.map((device, index) => {
        const selected = selectedDevices.find((d) => d.name === device.name);
        return (
          <TouchableOpacity
            key={index}
            style={[themeStyles.card, selected && { borderColor: "#38bdf8", borderWidth: 2 }]}
            onPress={() => toggleSelect(device)}
          >
            <View style={themeStyles.cardHeader}>
              <Text style={themeStyles.cardTitle}>{device.name}</Text>
              <MaterialCommunityIcons
                name={device.icon}
                size={22}
                color={selected ? "#38bdf8" : "#bbb"}
              />
            </View>
            <Text style={themeStyles.subText}>{device.sub}</Text>
          </TouchableOpacity>
        );
      })}

      <Button title="Save Devices" onPress={saveDevices} />
    </ScrollView>
  );
}
