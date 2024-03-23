import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { FIRESTORE_DB } from "../API/FirebaseConfig";

const AppointmentScreen = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      const querySnapshot = await getDocs(collection(FIRESTORE_DB, "appointments")); // Make sure 'appointments' matches your collection name in Firestore
      const appointmentsArray = [];
      querySnapshot.forEach((doc) => {
        appointmentsArray.push({ id: doc.id, ...doc.data() });
      });
      setAppointments(appointmentsArray);
    };

    fetchAppointments();
  }, []);

  return (
    <ScrollView style={styles.container}>
      {appointments.map((appointment) => (
        <View key={appointment.id} style={styles.appointmentCard}>
          <Text style={styles.appointmentText}>Appointment ID: {appointment}</Text>
          
          <Text style={styles.appointmentText}>2 {appointment.date}</Text>
         
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 20,
  },
  appointmentCard: {
    backgroundColor: '#f0f0f0',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 10,
  },
  appointmentText: {
    fontSize: 16,
  },
});

export default AppointmentScreen;
