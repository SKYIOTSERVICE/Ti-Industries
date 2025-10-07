import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCnz4YuKYcZC_JI1VFHuUzM5cOrWtey_0o",
  authDomain: "ti-industries-2c498.firebaseapp.com",
  databaseURL: "https://ti-industries-2c498-default-rtdb.firebaseio.com/",
  projectId: "ti-industries-2c498",
  storageBucket: "ti-industries-2c498.firebasestorage.app",
  messagingSenderId: "823655539807",
  appId: "1:823655539807:web:dd4b75715de74fa4cb27ea"
};

const app = initializeApp(firebaseConfig);

// Initialize auth with persistence in React Native
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

const db = getDatabase(app);

export { auth, db, firebaseConfig };

















