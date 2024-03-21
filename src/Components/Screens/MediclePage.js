import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

const MedicalPage = () => {
  const navigation = useNavigation();

  const handlePressAppointment = () => {
    navigation.navigate("AppointmentScreen");
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.featureButton}
        onPress={handlePressAppointment}
      >
        <Text style={styles.featureText}>Appointment</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.featureButton}>
        <Text style={styles.featureText}>Current Diagnoses</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.featureButton}>
        <Text style={styles.featureText}>Prescription & Medication</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    backgroundColor: "#bdc3c7",
    padding: 20, // Add some padding around the container
  },
  featureButton: {
    backgroundColor: "#ecf0f1",
    padding: 15,
    marginVertical: 10,
    width: "100%", // Make buttons full width
    borderRadius: 10, // Optional: if you want buttons to have rounded corners
    alignItems: "center", // Center text in button
  },
  featureText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  // ...add other styles you might need...
});

export default MedicalPage;
