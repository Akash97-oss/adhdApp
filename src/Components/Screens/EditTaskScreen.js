import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";
import { updateTask } from "../API/TaskContext";

const EditTaskScreen = ({ route, navigation }) => {
  const { task } = route.params;
  const [title, setTitle] = useState(task.title);
  const [info, setInfo] = useState(task.info);

  const handleSave = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Task Title"
      />
      <TextInput
        value={info}
        onChangeText={setInfo}
        placeholder="Task Info"
        multiline
      />
      <Button title="Save Changes" onPress={handleSave} />
    </View>
  );
};

export default EditTaskScreen;
