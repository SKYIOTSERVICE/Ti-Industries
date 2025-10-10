import React, { useState, useEffect } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../ThemeContext";

export default function AddDevicesScreen({ navigation }) {
  const { themeStyles } = useTheme();
  const [selectedDevices, setSelectedDevices] = useState([]);
  const [availableDevices, setAvailableDevices] = useState([
    { name: "Living Room Thermostat", value: "21°C", sub: "Humidity: 45%", icon: "thermometer", progress: 50, isOn: true },
    { name: "Kitchen Lights", value: "On", sub: "Brightness: 80%", icon: "lightbulb-on-outline", progress: 75, isOn: true },
    { name: "Security Camera", value: "Online", sub: "Live Feed", icon: "cctv", progress: 90, isOn: true },
    { name: "Smart Door Lock", value: "Locked", sub: "Status: Secure", icon: "lock", progress: 100, isOn: false },
    { name: "Garden Sprinkler", value: "Off", sub: "Watering schedule", icon: "watering-can", progress: 30, isOn: false },
  ]);

  // Load already selected devices to prevent duplicates
  useEffect(() => {
    const loadSelected = async () => {
      const saved = await AsyncStorage.getItem("devices");
      if (saved) setSelectedDevices(JSON.parse(saved));
    };
    loadSelected();
  }, []);

  const toggleSelect = (device) => {
    if (selectedDevices.find((d) => d.name === device.name)) {
      setSelectedDevices(selectedDevices.filter((d) => d.name !== device.name));
    } else {
      setSelectedDevices([...selectedDevices, device]);
    }
  };

  const saveDevices = async () => {
    // Only save selected devices, avoiding duplicates
    await AsyncStorage.setItem("devices", JSON.stringify(selectedDevices));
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

      {/* Custom styled button */}
      <TouchableOpacity
        onPress={saveDevices}
        disabled={selectedDevices.length === 0}
        style={{
          backgroundColor: selectedDevices.length > 0 ? "#38bdf8" : "#94a3b8",
          paddingVertical: 14,
          borderRadius: 10,
          alignItems: "center",
          marginTop: 20,
          opacity: selectedDevices.length > 0 ? 1 : 0.6,
        }}
      >
        <Text
          style={{
            color: "#fff", // text color
            fontSize: 16,
            fontWeight: "bold",
          }}
        >
          {selectedDevices.length > 0 ? "Save Selected Devices" : "Select Devices to Save"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
