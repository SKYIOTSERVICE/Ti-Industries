import React, { useState, useEffect } from "react";
import { ScrollView, Text, TextInput, Button, Switch, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../ThemeContext";

export default function DetailsScreen({ route, navigation }) {
  const { themeStyles } = useTheme();
  const { index } = route.params;
  const [device, setDevice] = useState(null);
  const [value, setValue] = useState("");
  const [sub, setSub] = useState("");
  const [progress, setProgress] = useState(0);
  const [isOn, setIsOn] = useState(false);

  useEffect(() => {
    const loadDevice = async () => {
      const saved = await AsyncStorage.getItem("devices");
      const devices = saved ? JSON.parse(saved) : [];
      const d = devices[index];
      setDevice(d);
      setValue(d.value);
      setSub(d.sub);
      setProgress(d.progress || 0);
      setIsOn(d.isOn || false);
    };
    loadDevice();
  }, []);

  const addNotification = async (text) => {
    const saved = await AsyncStorage.getItem("notifications");
    const notifArray = saved ? JSON.parse(saved) : [];
    notifArray.push({ id: Date.now(), text });
    await AsyncStorage.setItem("notifications", JSON.stringify(notifArray));
  };

  const saveChanges = async () => {
    const saved = await AsyncStorage.getItem("devices");
    const devices = saved ? JSON.parse(saved) : [];
    devices[index] = { ...device, value, sub, progress: Number(progress), isOn };
    await AsyncStorage.setItem("devices", JSON.stringify(devices));

    await addNotification(`${device.name} updated: ${value}`);
    navigation.goBack();
  };

  const toggleSwitch = async () => {
    const newStatus = !isOn;
    setIsOn(newStatus);

    let newValue;
    if (device.name === "Smart Door Lock") newValue = newStatus ? "Locked" : "Unlocked";
    else newValue = newStatus ? "On" : "Off";

    setValue(newValue);
    const saved = await AsyncStorage.getItem("devices");
    const devices = saved ? JSON.parse(saved) : [];
    devices[index] = { ...device, value: newValue, isOn: newStatus };
    await AsyncStorage.setItem("devices", JSON.stringify(devices));

    await addNotification(`${device.name} ${newValue}`);
  };

  if (!device) return null;

  return (
    <ScrollView style={themeStyles.container}>
      <MaterialCommunityIcons name={device.icon} size={50} color="#38bdf8" />

      <Text style={themeStyles.cardTitle}>Device Name</Text>
      <Text style={[themeStyles.subText, { marginBottom: 12 }]}>{device.name}</Text>

      <Text style={themeStyles.cardTitle}>Sub Text</Text>
      <TextInput value={sub} onChangeText={setSub} style={themeStyles.input} />

      {["Living Room Thermostat", "Kitchen Lights"].includes(device.name) && (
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

      {["Living Room Thermostat", "Kitchen Lights", "Garden Sprinkler", "Smart Door Lock"].includes(device.name) && (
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

      {["Living Room Thermostat", "Kitchen Lights", "Garden Sprinkler"].includes(device.name) && (
        <>
          <Text style={themeStyles.cardTitle}>Progress (%)</Text>
          <TextInput
            value={String(progress)}
            keyboardType="numeric"
            onChangeText={(text) => setProgress(text.replace(/[^0-9]/g, ""))}
            style={themeStyles.input}
          />
        </>
      )}

      <Button title="Save Changes" onPress={saveChanges} />
    </ScrollView>
  );
}
