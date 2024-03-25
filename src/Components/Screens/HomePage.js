import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useTasks } from "../API/TaskContext";

import { useNavigation } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";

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
      <ScrollView style={{ width: "100%" }}>
        {tasks.map((task) => (
          <View key={task.id} style={styles.taskContainer}>
            <View style={styles.priorityDisplay}>
              {[1, 2, 3].map((star) => (
                <Ionicons
                  key={star}
                  name={star <= task.priority ? "star" : "star-outline"}
                  size={20}
                  color="gold"
                />
              ))}
            </View>
            <Text style={styles.taskTitle}>{task.title}</Text>
            <Text style={styles.taskInfo}>{task.info}</Text>
            <Text style={styles.taskDate}>
              {new Date(task.date).toLocaleDateString()}{" "}
              {new Date(task.date).toLocaleTimeString()}
            </Text>
            <TouchableOpacity
              onPress={() => deleteTask(task.id)}
              style={styles.deleteButton}
            >
              <Ionicons name="checkmark" size={24} color="red" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigateToEditTask(task)}>
              <Text>Edit</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
      <View style={styles.addButtonContainer}>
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

const styles = StyleSheet.create({
  priorityDisplay: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginBottom: 8,
  },

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#bdc3c7",
    width: "100%",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
  },
  tasksList: {
    width: "100%",
  },
  taskDate: {
    fontSize: 12,
    color: "#666",
    marginTop: 10,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 5,
  },
  outerContainer: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    padding: 20,
  },
  addButton: {
    position: "absolute",
    right: -180,
    bottom: 20,
    backgroundColor: "#2ecc71",
    borderRadius: 50,
    padding: 15,
    zIndex: 10,
  },
  taskContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    margin: 10,
    borderWidth: 1,
    borderColor: "#3498db",
    backgroundColor: "#3498db",
    marginVertical: 5,
    borderRadius: 5,
    width: "90%",
    marginBottom: 10,
    padding: 10,
  },
});

export default HomePage;
