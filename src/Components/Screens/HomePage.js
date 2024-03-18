import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useTasks } from "../API/TaskContext";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

const HomePage = () => {
  const navigation = useNavigation();
  const { tasks, deleteTask } = useTasks();

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity onPress={() => navigation.toggleDrawer()}>
          <Ionicons name="menu" size={24} color="#3498db" />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      {tasks.map((task) => (
        <View key={task.id} style={styles.taskContainer}>
          <Text style={styles.taskTitle}>{task.title}</Text>
          <Text>{task.info}</Text>
          <TouchableOpacity onPress={() => deleteTask(task.id)}>
            <Ionicons name="checkmark" size={24} color="red" />
          </TouchableOpacity>
        </View>
      ))}

      <View style={styles.container}>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate("Tasks")}
        >
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Add styles for the taskContainer and taskTitle
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2ecc71",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
  },
  tasksList: {
    width: "100%",
  },
  taskItem: {
    // Styles for each task item
  },
  taskTitle: {
    fontWeight: "bold",
  },
  addButton: {
    position: "absolute",
    right: -180,
    bottom: 20,
    backgroundColor: "#3498db",
    borderRadius: 50,
    padding: 15,
    zIndex: 10,
  },
  taskContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    margin: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#3498db",
    backgroundColor: "#3498db",
  },
});

export default HomePage;
