import React, { useState, useEffect } from "react";
import { ScrollView, Text, TouchableOpacity, View, Switch } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../ThemeContext";

export default function IoTDashboard({ navigation }) {
  const { themeStyles } = useTheme();
  const [devices, setDevices] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // Load selected devices and notifications on focus
  useEffect(() => {
    const loadData = async () => {
      const savedDevices = await AsyncStorage.getItem("devices");
      const savedNotifications = await AsyncStorage.getItem("notifications");
      if (savedDevices) setDevices(JSON.parse(savedDevices)); // only selected devices
      if (savedNotifications) setNotifications(JSON.parse(savedNotifications));
    };
    const unsubscribe = navigation.addListener("focus", loadData);
    return unsubscribe;
  }, [navigation]);

  const toggleDevice = async (index) => {
    const newDevices = [...devices];
    const device = newDevices[index];

    device.isOn = !device.isOn;

    if (device.name === "Smart Door Lock") {
      device.value = device.isOn ? "Locked" : "Unlocked";
      await addNotification(`${device.name} ${device.value}`);
    } else {
      device.value = device.isOn ? "On" : "Off";
      await addNotification(`${device.name} turned ${device.value}`);
    }

    setDevices(newDevices);
    await AsyncStorage.setItem("devices", JSON.stringify(newDevices));
  };

  const addNotification = async (text) => {
    const saved = await AsyncStorage.getItem("notifications");
    const notifArray = saved ? JSON.parse(saved) : [];
    notifArray.push({ id: Date.now(), text });
    await AsyncStorage.setItem("notifications", JSON.stringify(notifArray));
    setNotifications(notifArray);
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

      {/* Notifications Button */}
      <TouchableOpacity
        style={[themeStyles.card, { alignItems: "center" }]}
        onPress={() => navigation.navigate("Notifications")}
      >
        <MaterialCommunityIcons name="bell-outline" size={30} color="#38bdf8" />
        <Text style={[themeStyles.cardTitle, { marginTop: 10 }]}>
          Notifications {notifications.length > 0 ? `(${notifications.length})` : ""}
        </Text>
      </TouchableOpacity>

      {devices.length === 0 ? (
        <Text style={[themeStyles.subText, { textAlign: "center", marginTop: 20 }]}>
          No devices selected yet. Tap “Add Devices” above.
        </Text>
      ) : (
        devices.map((device, index) => (
          <TouchableOpacity
            key={index}
            style={themeStyles.card}
            onPress={() => navigation.navigate("Details", { index })}
          >
            <View style={themeStyles.cardHeader}>
              <Text style={themeStyles.cardTitle}>{device.name}</Text>
              <MaterialCommunityIcons name={device.icon} size={20} color="#bbb" />
            </View>

            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <Text style={themeStyles.value}>{device.value}</Text>
              {["Living Room Thermostat", "Kitchen Lights", "Garden Sprinkler", "Smart Door Lock"].includes(device.name) && (
                <Switch
                  value={device.isOn}
                  onValueChange={() => toggleDevice(index)}
                  trackColor={{ false: "#ccc", true: "#38bdf8" }}
                  thumbColor={device.isOn ? "#fff" : "#000"}
                />
              )}
            </View>

            <Text style={themeStyles.subText}>{device.sub}</Text>

            {["Living Room Thermostat", "Kitchen Lights", "Garden Sprinkler"].includes(device.name) && (
              <View style={{ marginTop: 10 }}>
                <Text style={[themeStyles.subText, { marginBottom: 4 }]}>
                  Progress: {device.progress || 0}%
                </Text>
                <View style={{ height: 10, width: "100%", backgroundColor: "#334155", borderRadius: 5 }}>
                  <View style={{ height: "100%", width: `${device.progress || 0}%`, backgroundColor: "#38bdf8", borderRadius: 5 }} />
                </View>
              </View>
            )}
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
}
