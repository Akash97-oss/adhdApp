import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Platform,
  Text,
  TouchableOpacity,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useTasks } from "../API/TaskContext";
import { Ionicons } from "@expo/vector-icons";

const TaskEntry = () => {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskInfo, setTaskInfo] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [priority, setPriority] = useState(1);
  const { addTask } = useTasks();

  const handleSave = () => {
    addTask({
      title: taskTitle,
      info: taskInfo,
      date: date.toISOString(),
      priority,
    });
    setTaskTitle("");
    setTaskInfo("");
    setDate(new Date());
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

      <TouchableOpacity style={styles.button} onPress={showDatepicker}>
        <Text style={styles.buttonText}>Pick Date</Text>
      </TouchableOpacity>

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

      <View style={styles.priorityContainer}>
        {[1, 2, 3].map((star) => (
          <TouchableOpacity key={star} onPress={() => setPriority(star)}>
            <Ionicons
              name={star <= priority ? "star" : "star-outline"}
              size={24}
              color="gold"
            />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
};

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
  button: {
    backgroundColor: "#3498db",
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
    width: "60%", // Adjust width as needed
    alignItems: "center",
  },
  buttonText: {
    color: "#FFF",
    fontSize: 16,
  },
  priorityContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
});

export default TaskEntry;
