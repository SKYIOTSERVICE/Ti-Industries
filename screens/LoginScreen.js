// screens/LoginScreen.js
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth, firebaseConfig } from "../firebase";
import {
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
} from "firebase/auth";

export default function LoginScreen({ navigation }) {
  const [loginMethod, setLoginMethod] = useState("email"); // Default to email login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState(""); // Only 10-digit number
  const [code, setCode] = useState("");
  const [confirmResult, setConfirmResult] = useState(null);

  // Removed recaptchaVerifier ref since recaptcha is not used
  // const recaptchaVerifier = useRef(null);

  const handleEmailLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      
    } catch (err) {
      Alert.alert("Login Error", err.message);
    }
  };

  const sendVerification = async () => {
    if (phone.length !== 10) {
      Alert.alert("Invalid Phone Number", "Please enter a 10-digit phone number.");
      return;
    }

    const fullPhone = `+91${phone}`;

    try {
      // Removed recaptchaVerifier.current param since recaptcha is not used
      const confirmation = await signInWithPhoneNumber(auth, fullPhone);
      setConfirmResult(confirmation);
      Alert.alert("Code Sent", "Check your SMS for the verification code.");
    } catch (err) {
      Alert.alert("Phone Error", err.message);
    }
  };

  const confirmCode = async () => {
    try {
      await confirmResult.confirm(code);
      
    } catch (err) {
      Alert.alert("Verification Error", err.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Removed FirebaseRecaptchaVerifierModal component */}

      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[
            styles.toggleButton,
            loginMethod === "email" && styles.activeToggle,
          ]}
          onPress={() => {
            setLoginMethod("email");
            setConfirmResult(null);
          }}
        >
          <Text style={styles.toggleText}>Email & Password</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.toggleButton,
            loginMethod === "phone" && styles.activeToggle,
          ]}
          onPress={() => {
            setLoginMethod("phone");
            setConfirmResult(null);
          }}
        >
          <Text style={styles.toggleText}>Phone & PIN</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>Welcome Back!</Text>
      <Text style={styles.subtitle}>Sign in to continue to TI Industries.</Text>

      {loginMethod === "email" ? (
        <>
          <TextInput
            placeholder="Email"
            placeholderTextColor="#ccc"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#ccc"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity style={styles.button} onPress={handleEmailLogin}>
            <Text style={styles.buttonText}>Sign In with Email</Text>
          </TouchableOpacity>
        </>
      ) : !confirmResult ? (
        <>
          <View style={styles.phoneInputContainer}>
            <View style={styles.countryCodeBox}>
              <Text style={styles.countryCodeText}>+91</Text>
            </View>
            <TextInput
              placeholder="Phone Number"
              placeholderTextColor="#ccc"
              style={styles.phoneNumberInput}
              value={phone}
              onChangeText={(text) => {
                const digitsOnly = text.replace(/\D/g, '').slice(0, 10);
                setPhone(digitsOnly);
              }}
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>

          <TouchableOpacity style={styles.button} onPress={sendVerification}>
            <Text style={styles.buttonText}>Send Code</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <TextInput
            placeholder="Enter Code"
            placeholderTextColor="#ccc"
            style={styles.input}
            value={code}
            onChangeText={setCode}
            keyboardType="number-pad"
          />
          <TouchableOpacity style={styles.button} onPress={confirmCode}>
            <Text style={styles.buttonText}>Confirm Code</Text>
          </TouchableOpacity>
        </>
      )}

      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.link}>Don't have an account? Register</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0e293b",
    justifyContent: "center",
    padding: 20,
  },
  toggleContainer: {
    flexDirection: "row",
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 20,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: "#1f3b52",
    alignItems: "center",
  },
  activeToggle: {
    backgroundColor: "#2fb1ff",
  },
  toggleText: {
    color: "#fff",
    fontWeight: "bold",
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 6,
    textAlign: "center",
  },
  subtitle: {
    color: "#9fb0c1",
    fontSize: 14,
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#1f3b52",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    color: "#fff",
  },
  phoneInputContainer: {
    flexDirection: "row",
    backgroundColor: "#1f3b52",
    borderRadius: 8,
    marginBottom: 12,
    overflow: "hidden",
  },
  countryCodeBox: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
    backgroundColor: "#153042",
  },
  countryCodeText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  phoneNumberInput: {
    flex: 1,
    color: "#fff",
    padding: 12,
  },
  button: {
    backgroundColor: "#2fb1ff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 12,
  },
  buttonText: {
    color: "#000",
    fontWeight: "bold",
  },
  link: {
    color: "#9fb0c1",
    textAlign: "center",
    marginTop: 15,
  },
});
