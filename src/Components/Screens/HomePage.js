import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useTasks } from "../TaskContext";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

const HomePage = () => {
  const navigation = useNavigation();
  const { tasks } = useTasks();

  return (
    <View style={styles.container}>
      <Text style={styles.text}></Text>

      <View style={styles.container}>
        <Text style={styles.text}></Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate("Tasks")}
        >
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {tasks.map((task, index) => (
        <View key={index} style={styles.taskContainer}>
          <Text style={styles.taskTitle}>{task.title}</Text>
          <Text>{task.info}</Text>
        </View>
      ))}
    </View>
  );
};

// Add styles for the taskContainer and taskTitle
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
  },
  taskContainer: {
    margin: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  taskTitle: {
    fontWeight: "bold",
  },
  addButton: {
    position: "absolute",
    right: 30,
    bottom: 30,
    backgroundColor: "#007bff",
    borderRadius: 50,
    padding: 15,
  },
  // ... rest of your styles
});

export default HomePage;
