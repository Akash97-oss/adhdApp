import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTasks } from "../API/TaskContext";
import ProgressBar from "../Layouts/ProgressBar";

const AchievementsScreen = () => {
  const { achievements, points } = useTasks();
  const totalTasksForAchievement = 10;
  const progress = points / totalTasksForAchievement;

  return (
    <View style={styles.container}>
      <ProgressBar progress={progress} />
      {points >= totalTasksForAchievement &&
        achievements.includes("First Medal") && (
          <View style={styles.achievementItem}>
            <Text style={styles.achievementText}>First Medal</Text>
            <MaterialCommunityIcons
              name="trophy-award"
              size={24}
              color="gold"
            />
          </View>
        )}
      {progress === 1 && (
        <View style={styles.congratulationMessage}>
          <Text style={styles.congratulationText}>
            Congratulations! You've achieved the medals!
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  congratulationMessage: {
    marginTop: 20,
    alignItems: "center",
  },
  congratulationText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#3498db",
  },
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#fff",
  },
  achievementItem: {
    flexDirection: "row",
    padding: 20,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#f8f8f8",
    borderRadius: 10,
  },
  achievementText: {
    fontSize: 18,
  },
  separator: {
    height: 1,
    backgroundColor: "#e0e0e0", // Light grey separator color
    marginVertical: 8, // Margin between items
  },
});
export default AchievementsScreen;
