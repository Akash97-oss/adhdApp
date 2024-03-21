import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Platform,
  Text,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useTasks } from "../API/TaskContext";

const TaskEntry = () => {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskInfo, setTaskInfo] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const { addTask } = useTasks();

  const handleSave = () => {
    // Include the date in the task object
    addTask({ title: taskTitle, info: taskInfo, date: date.toISOString() });
    setTaskTitle("");
    setTaskInfo("");
    setDate(new Date()); // Reset or keep the date
  };

  const onChangeDate = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(Platform.OS === "ios");
    setDate(currentDate);
  };

  const showDatepicker = () => {
    setShowDatePicker(true);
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
      <Button title="Pick Date" onPress={showDatepicker} />
      {showDatePicker && (
        <DateTimePicker
          testID="dateTimePicker"
          value={date}
          mode="date"
          is24Hour={true}
          display="default"
          onChange={onChangeDate}
        />
      )}
      <Button title="Save" onPress={handleSave} />
    </View>
  );
};

// Add your styles here
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#bdc3c7",
  },
  input: {
    width: "100%",
    height: 50,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#3498db",
    fontSize: 16,
  },
});

export default TaskEntry;
