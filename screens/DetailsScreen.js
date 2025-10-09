import React, { useState } from "react";
import { ScrollView, Text, TextInput, Button, Switch, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../ThemeContext";

export default function DetailsScreen({ route, navigation }) {
  const { themeStyles } = useTheme();
  const { index, device } = route.params;

  const [name, setName] = useState(device.name);
  const [value, setValue] = useState(device.value);
  const [sub, setSub] = useState(device.sub);
  const [progress, setProgress] = useState(device.progress || 0);
  const [isOn, setIsOn] = useState(device.isOn || false);

  const saveChanges = async () => {
    const savedDevices = await AsyncStorage.getItem("devices");
    let devices = savedDevices ? JSON.parse(savedDevices) : [];
    devices[index] = { ...devices[index], name, value, sub, progress: Number(progress), isOn };
    await AsyncStorage.setItem("devices", JSON.stringify(devices));
    navigation.goBack();
  };

  const toggleSwitch = () => {
    const newStatus = !isOn;
    setIsOn(newStatus);
    setValue(newStatus ? "On" : "Off");
  };

  return (
    <ScrollView style={themeStyles.container}>
      <MaterialCommunityIcons name={device.icon} size={50} color="#38bdf8" />
      <Text style={themeStyles.cardTitle}>Device Name</Text>
      <TextInput value={name} onChangeText={setName} style={themeStyles.input} />



      

      <Text style={themeStyles.cardTitle}>Sub Text</Text>
      <TextInput value={sub} onChangeText={setSub} style={themeStyles.input} />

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

      <Button title="Save Changes" onPress={saveChanges} />
    </ScrollView>
  );
}
