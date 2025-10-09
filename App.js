// App.js
import React, { useState, useEffect } from "react";
import { View, ActivityIndicator, Button, Alert } from "react-native";
import { NavigationContainer, DefaultTheme, DarkTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

import { ThemeContext } from "./ThemeContext";

// Screens
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import IoTDashboard from "./screens/IoTDashboard";
import ProfileScreen from "./screens/ProfileScreen";
import DetailsScreen from "./screens/DetailsScreen";
import NotificationsScreen from "./screens/NotificationsScreen";
import ChangePasswordScreen from "./screens/ChangePasswordScreen";
import AddDevicesScreen from "./screens/AddDevicesScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// --- Dashboard Stack ---
function DashboardStack() {
  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await signOut(auth);
          },
        },
      ]
    );
  };

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#0f172a" },
        headerTintColor: "#fff",
      }}
    >
      <Stack.Screen
        name="DashboardMain"
        component={IoTDashboard}
        options={{
          title: "Dashboard",
          headerRight: () => <Button onPress={handleLogout} title="Logout" color="#38bdf8" />,
        }}
      />
      <Stack.Screen name="Details" component={DetailsScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="AddDevices" component={AddDevicesScreen} />
    </Stack.Navigator>
  );
}

// --- Profile Stack ---
function ProfileStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#0f172a" },
        headerTintColor: "#fff",
      }}
    >
      <Stack.Screen
        name="ProfileMain"
        component={ProfileScreen}
        options={{ title: "Profile" }}
      />
      <Stack.Screen
        name="ChangePassword"
        component={ChangePasswordScreen}
        options={{ title: "Change Password" }}
      />
    </Stack.Navigator>
  );
}

// --- Main Tabs ---
function MainTabs({ darkMode }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { backgroundColor: darkMode ? "#1e293b" : "#f1f5f9" },
        tabBarActiveTintColor: darkMode ? "#38bdf8" : "#0f172a",
        tabBarInactiveTintColor: "#94a3b8",
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === "Home") iconName = "home";
          else if (route.name === "Profile") iconName = "account";
          return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={DashboardStack} />
      <Tab.Screen name="Profile" component={ProfileStack} />
    </Tab.Navigator>
  );
}

// --- Main App ---
export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [loadingTheme, setLoadingTheme] = useState(true);
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  // Load theme
  useEffect(() => {
    AsyncStorage.getItem("darkMode")
      .then((saved) => {
        if (saved !== null) setDarkMode(saved === "true");
      })
      .finally(() => setLoadingTheme(false));
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("darkMode", darkMode.toString());
  }, [darkMode]);

  // Listen for Firebase auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoadingAuth(false);
    });
    return unsubscribe;
  }, []);

  if (loadingTheme || loadingAuth) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#38bdf8" />
      </View>
    );
  }

  const themeStyles = darkMode ? darkThemeStyles : lightThemeStyles;

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode, themeStyles }}>
      <NavigationContainer theme={darkMode ? DarkTheme : DefaultTheme}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {user ? (
            <Stack.Screen name="Main">
              {() => <MainTabs darkMode={darkMode} />}
            </Stack.Screen>
          ) : (
            <>
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="Register" component={RegisterScreen} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeContext.Provider>
  );
}

// --- Theme Styles ---
const darkThemeStyles = {
  container: { flex: 1, backgroundColor: "#0f172a", padding: 16 },
  header: { fontSize: 20, fontWeight: "bold", color: "#fff", marginBottom: 20 },
  card: {
    backgroundColor: "#1e293b",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#334155",
  },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  cardTitle: { fontSize: 16, fontWeight: "600", color: "#e2e8f0" },
  value: { fontSize: 22, fontWeight: "bold", color: "#fff" },
  subText: { fontSize: 14, color: "#94a3b8", marginTop: 4 },
  detailsContainer: { flex: 1, backgroundColor: "#0f172a", justifyContent: "center", alignItems: "center" },
  detailsTitle: { fontSize: 22, fontWeight: "bold", color: "#fff", marginTop: 20 },
  detailsValue: { fontSize: 28, fontWeight: "bold", color: "#38bdf8", marginTop: 10 },
  detailsSub: { fontSize: 16, color: "#94a3b8", marginTop: 6 },
  input: {
    backgroundColor: "#fff",
    color: "#000",
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 12,
  },
  settingRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#1e293b", padding: 16, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: "#334155" },
};

const lightThemeStyles = {
  container: { flex: 1, backgroundColor: "#f8fafc", padding: 16 },
  header: { fontSize: 20, fontWeight: "bold", color: "#0f172a", marginBottom: 20 },
  card: { backgroundColor: "#e2e8f0", borderRadius: 12, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: "#cbd5e1" },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  cardTitle: { fontSize: 16, fontWeight: "600", color: "#0f172a" },
  value: { fontSize: 22, fontWeight: "bold", color: "#0f172a" },
  subText: { fontSize: 14, color: "#475569", marginTop: 4 },
  detailsContainer: { flex: 1, backgroundColor: "#f8fafc", justifyContent: "center", alignItems: "center" },
  detailsTitle: { fontSize: 22, fontWeight: "bold", color: "#0f172a", marginTop: 20 },
  detailsValue: { fontSize: 28, fontWeight: "bold", color: "#2563eb", marginTop: 10 },
  detailsSub: { fontSize: 16, color: "#475569", marginTop: 6 },
  input: {
    backgroundColor: "#000",
    color: "#fff",
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    marginBottom: 12,
  },
  settingRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#e2e8f0", padding: 16, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: "#cbd5e1" },
};
