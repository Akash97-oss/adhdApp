import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Text,
} from "react-native";
import { FIREBASE_AUTH } from "../Components/API/FirebaseConfig";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

import { KeyboardAvoidingView } from "react-native";

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const auth = FIREBASE_AUTH;

  const signIn = async () => {
    setLoading(true);
    try {
      const response = await signInWithEmailAndPassword(auth, email, password);
      console.log(response);
      navigation.navigate("Home");
    } catch (error) {
      console.error(error);
      alert("Sign-in failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const signUp = async () => {
    setLoading(true);
    try {
      const response = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      console.log(response);
      alert("Please check your email to verify your account.");
    } catch (error) {
      console.error(error);
      alert("Sign-up failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <View style={styles.container}>
      <KeyboardAvoidingView behavior="padding">
        <TextInput
          style={styles.input}
          onChangeText={(text) => setEmail(text)}
          value={email}
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          value={password}
          placeholder="Password"
          secureTextEntry={true}
          autoCapitalize="none"
          onChangeText={(text) => setPassword(text)}
        />
        {loading ? (
          <ActivityIndicator size="large" color="#e67e22" />
        ) : (
          <>
            <TouchableOpacity style={styles.loginButton} onPress={signIn}>
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.createAccountButton}
              onPress={signUp}
            >
              <Text style={styles.buttonText}>Create account</Text>
            </TouchableOpacity>
          </>
        )}
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    marginVertical: 4,
    width: "100%",
    height: 50,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#bdc3c7", // Grey color for input underline
    fontSize: 16,
  },

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    marginHorizontal: 20,
    // You might want to set a background color for your container if needed
  },
  input: {
    marginVertical: 10,
    width: "100%",
    height: 50,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#bdc3c7", // Use the grey color for the border
    borderRadius: 5, // Optional: if you want rounded corners for the text input
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: "#3498db", // Blue color for the Login button
    padding: 15,
    borderRadius: 5, // Optional: if you want rounded corners for the buttons
    alignItems: "center",
    marginBottom: 10,
  },
  createAccountButton: {
    backgroundColor: "#2ecc71", // Green color for the Create Account button
    padding: 15,
    borderRadius: 5, // Optional: if you want rounded corners for the buttons
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff", // White color for the button text
    fontSize: 16,
  },
});

export { LoginScreen };
