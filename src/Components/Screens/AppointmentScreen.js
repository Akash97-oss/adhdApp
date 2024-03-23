import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { doc, getDoc } from "firebase/firestore";
import { FIRESTORE_DB } from "../API/FirebaseConfig";

const AppointmentScreen = () => {
  const [appointmentData, setAppointmentData] = useState(null);

  useEffect(() => {
    const fetchAppointmentData = async () => {
      const docRef = doc(FIRESTORE_DB, "appointment1", "appointmen");
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setAppointmentData(docSnap.data());
      } else {
        console.log("No such document!");
      }
    };

    fetchAppointmentData();
  }, []);

  if (!appointmentData) {
    return <Text>Loading...</Text>;
  }

  return (
    <View style={styles.container}>
      {Object.entries(appointmentData).map(([date, value]) => (
        <Text key={date} style={styles.dateText}>
          {date}: {value}
        </Text>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  dateText: {
    fontSize: 16,
    marginBottom: 10,
  },
});

export default AppointmentScreen;
