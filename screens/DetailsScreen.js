import React from "react";
import { View, Text } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../ThemeContext";

export default function DetailsScreen({ route }) {
  const { themeStyles } = useTheme();
  const { title, value, sub, icon } = route.params;

  return (
    <View style={themeStyles.detailsContainer}>
      <MaterialCommunityIcons name={icon} size={50} color="#fff" />
      <Text style={themeStyles.detailsTitle}>{title}</Text>
      <Text style={themeStyles.detailsValue}>{value}</Text>
      <Text style={themeStyles.detailsSub}>{sub}</Text>
    </View>
  );
}
