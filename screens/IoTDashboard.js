import React, { useState, useEffect } from "react";
import { ScrollView, Text, TouchableOpacity, View, Switch } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../ThemeContext";

export default function IoTDashboard({ navigation }) {
  const { themeStyles } = useTheme();
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    const loadDevices = async () => {
      const saved = await AsyncStorage.getItem("devices");
      if (saved) setDevices(JSON.parse(saved));
    };
    const unsubscribe = navigation.addListener("focus", loadDevices);
    return unsubscribe;
  }, [navigation]);

  const toggleDevice = async (index) => {
    const newDevices = [...devices];
    const device = newDevices[index];

    device.isOn = !device.isOn;
    if (device.name === "Smart Door Lock") {
      device.value = device.isOn ? "Locked" : "Unlocked";
    } else if (["Living Room Thermostat", "Kitchen Lights", "Garden Sprinkler"].includes(device.name)) {
      device.value = device.isOn ? "On" : "Off";
    }

    setDevices(newDevices);
    await AsyncStorage.setItem("devices", JSON.stringify(newDevices));
  };

  const getDisplayValue = (device) => {
    if (["Living Room Thermostat", "Kitchen Lights"].includes(device.name)) {
      return `${device.value}`;
    }
    return device.value;
  };

  return (
    <ScrollView style={themeStyles.container}>
      <Text style={themeStyles.header}>IoT Dashboard</Text>

      {/* Add Device Button */}
      <TouchableOpacity
        style={[themeStyles.card, { alignItems: "center" }]}
        onPress={() => navigation.navigate("AddDevices")}
      >
        <MaterialCommunityIcons name="plus-circle-outline" size={30} color="#38bdf8" />
        <Text style={[themeStyles.cardTitle, { marginTop: 10 }]}>Add Devices</Text>
      </TouchableOpacity>

      {devices.length === 0 ? (
        <Text style={[themeStyles.subText, { textAlign: "center", marginTop: 20 }]}>
          No devices added yet. Tap “Add Devices” above.
        </Text>
      ) : (
        devices.map((device, index) => (
          <TouchableOpacity
            key={index}
            style={themeStyles.card}
            onPress={() => navigation.navigate("Details", { index, device })}
          >
            <View style={themeStyles.cardHeader}>
              <Text style={themeStyles.cardTitle}>{device.name}</Text>
              <MaterialCommunityIcons name={device.icon} size={20} color="#bbb" />
            </View>

            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <Text style={themeStyles.value}>{getDisplayValue(device)}</Text>

              {/* Toggle for ON/OFF or Locked/Unlocked */}
              {["Living Room Thermostat", "Kitchen Lights", "Garden Sprinkler", "Smart Door Lock"].includes(device.name) && (
                <Switch
                  value={device.isOn}
                  onValueChange={() => toggleDevice(index)}
                  trackColor={{ false: "#ccc", true: "#38bdf8" }}
                  thumbColor={device.isOn ? "#fff" : "#000"}
                />
              )}
            </View>

            {/* Sub Text */}
            <Text style={themeStyles.subText}>{device.sub}</Text>

            {/* Progress Bar */}
            {["Living Room Thermostat", "Kitchen Lights", "Garden Sprinkler"].includes(device.name) && (
              <View style={{ marginTop: 10 }}>
                <Text style={[themeStyles.subText, { marginBottom: 4 }]}>
                  Progress: {device.progress || 0}%
                </Text>
                <View style={{ height: 10, width: "100%", backgroundColor: "#334155", borderRadius: 5 }}>
                  <View
                    style={{
                      height: "100%",
                      width: `${device.progress || 0}%`,
                      backgroundColor: "#38bdf8",
                      borderRadius: 5,
                    }}
                  />
                </View>
              </View>
            )}
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
}
