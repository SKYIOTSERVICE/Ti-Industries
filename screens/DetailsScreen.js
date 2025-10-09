import React, { useState } from "react";
import { ScrollView, Text, TextInput, Button, Switch, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../ThemeContext";

export default function DetailsScreen({ route, navigation }) {
  const { themeStyles } = useTheme();
  const { index, device } = route.params;

  // Device-specific states
  const [value, setValue] = useState(device.value); // numeric or text
  const [sub, setSub] = useState(device.sub);
  const [progress, setProgress] = useState(device.progress || 0);
  const [isOn, setIsOn] = useState(device.isOn || false);

  // Determine if value is numeric with %
  const numericValueDevices = ["Living Room Thermostat", "Kitchen Lights"];
  const showProgressDevices = ["Living Room Thermostat", "Kitchen Lights", "Garden Sprinkler"];
  const toggleDevices = ["Living Room Thermostat", "Kitchen Lights", "Garden Sprinkler", "Smart Door Lock"];

  const saveChanges = async () => {
    const savedDevices = await AsyncStorage.getItem("devices");
    let devices = savedDevices ? JSON.parse(savedDevices) : [];
    devices[index] = {
      ...devices[index],
      value,
      sub,
      progress: Number(progress),
      isOn,
    };
    await AsyncStorage.setItem("devices", JSON.stringify(devices));
    navigation.goBack();
  };

  const toggleSwitch = () => {
    const newStatus = !isOn;
    setIsOn(newStatus);

    if (device.name === "Smart Door Lock") {
      setValue(newStatus ? "Locked" : "Unlocked");
    } else {
      setValue(newStatus ? "On" : "Off");
    }
  };

  return (
    <ScrollView style={themeStyles.container}>
      <MaterialCommunityIcons name={device.icon} size={50} color="#38bdf8" />
      
      {/* Device Name */}
      <Text style={themeStyles.cardTitle}>Device Name</Text>
      <Text style={[themeStyles.subText, { marginBottom: 12 }]}>{device.name}</Text>

      {/* Sub Text */}
      <Text style={themeStyles.cardTitle}>
        {device.name === "Living Room Thermostat" ? "Humidity" :
         device.name === "Kitchen Lights" ? "Brightness" :
         device.name === "Security Camera" ? "Live Feed" :
         device.name === "Garden Sprinkler" ? "Water Schedule" :
         device.name === "Smart Door Lock" ? "Status" : "Sub Text"}
      </Text>
      <TextInput
        value={sub}
        onChangeText={setSub}
        style={themeStyles.input}
      />

      {/* Value Input */}
      {numericValueDevices.includes(device.name) && (
        <>
          <Text style={themeStyles.cardTitle}>
            {device.name === "Living Room Thermostat" ? "Temperature" : "Brightness"}
          </Text>
          <TextInput
            value={String(value).replace("%", "")}
            keyboardType="numeric"
            onChangeText={(text) => setValue(text.replace(/[^0-9]/g, ""))}
            style={themeStyles.input}
          />
          
        </>
      )}

      {/* Toggle for ON/OFF devices */}
      {toggleDevices.includes(device.name) && (
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 20 }}>
          <Text style={{ color: themeStyles.subText.color, marginRight: 10 }}>
            {device.name === "Smart Door Lock" ? "Locked / Unlocked" : "Toggle On/Off"}
          </Text>
          <Switch
            value={isOn}
            onValueChange={toggleSwitch}
            trackColor={{ false: "#ccc", true: "#38bdf8" }}
            thumbColor={isOn ? "#fff" : "#000"}
          />
        </View>
      )}

      {/* Progress Bar */}
      {showProgressDevices.includes(device.name) && (
        <>
          <Text style={themeStyles.cardTitle}>Progress (%)</Text>
          <TextInput
            value={String(progress)}
            keyboardType="numeric"
            onChangeText={(text) => setProgress(text.replace(/[^0-9]/g, ""))}
            style={themeStyles.input}
          />
          <View style={{ height: 10, width: "100%", backgroundColor: "#334155", borderRadius: 5, marginTop: 8, marginBottom: 20 }}>
            <View style={{ height: "100%", width: `${progress}%`, backgroundColor: "#38bdf8", borderRadius: 5 }} />
          </View>
        </>
      )}

      <Button title="Save Changes" onPress={saveChanges} />
    </ScrollView>
  );
}
