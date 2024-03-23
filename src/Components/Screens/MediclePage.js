import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

const MedicalPage = () => {
  const navigation = useNavigation();

  
  const handlePressAppointment = () => {
    navigation.navigate("AppointmentScreen");
  };

  
  const handlePressDiagnoses = () => {
    navigation.navigate("DiagnosesScreen"); 
  };

 
  const handlePressPrescription = () => {
    navigation.navigate("PrescriptionScreen"); 
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.featureButton}
        onPress={handlePressAppointment}
      >
        <Text style={styles.featureText}>Appointment</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.featureButton}
        onPress={handlePressDiagnoses}
      >
        <Text style={styles.featureText}>Current Diagnoses</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.featureButton}
        onPress={handlePressPrescription}
      >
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
    padding: 20,
  },
  featureButton: {
    backgroundColor: "#ecf0f1",
    padding: 15,
    marginVertical: 10,
    width: "100%",
    borderRadius: 10,
    alignItems: "center",
  },
  featureText: {
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default MedicalPage;
