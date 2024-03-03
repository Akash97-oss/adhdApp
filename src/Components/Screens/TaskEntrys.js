import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

const TaskEntry = ({ onAddTask }) => {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskInfo, setTaskInfo] = useState("");

  const handleSave = () => {
    onAddTask({ title: taskTitle, info: taskInfo });
    setTaskTitle("");
    setTaskInfo("");
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        onChangeText={setTaskTitle}
        value={taskTitle}
        placeholder="Task Title"
      />
      <TextInput
        style={styles.input}
        onChangeText={setTaskInfo}
        value={taskInfo}
        placeholder="Task Info"
        multiline
        numberOfLines={4}
      />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
};

// styles for TaskEntry

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  input: {
    width: "100%",
    height: 50,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    fontSize: 16,
  },
});

export default TaskEntry;
