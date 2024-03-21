import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";
import { updateTask } from "../API/TaskContext";

const EditTaskScreen = ({ route, navigation }) => {
  const { task } = route.params;
  const [title, setTitle] = useState(task.title);
  const [info, setInfo] = useState(task.info);

  const handleSave = () => {
    // Logic to update the task in your state management/context API
    // For example: updateTask(task.id, { title, info });
    navigation.goBack(); // Navigate back to the previous screen
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Task Title"
        // Add styling as needed
      />
      <TextInput
        value={info}
        onChangeText={setInfo}
        placeholder="Task Info"
        multiline
        // Add styling as needed
      />
      <Button title="Save Changes" onPress={handleSave} />
    </View>
  );
};

// Add styles here

export default EditTaskScreen;
