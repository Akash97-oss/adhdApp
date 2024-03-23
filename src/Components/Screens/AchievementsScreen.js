import React from "react";
import { View, Text, StyleSheet } from "react-native";
import ProgressBar from "../Layouts/ProgressBar";
import { useTasks } from "../API/TaskContext";
import AchievementItem from "../Layouts/AchievementItem";
const AchievementsScreen = () => {
  const { achievements, points } = useTasks();
  const firstMilestone = 10;
  const secondMilestone = 20;

  const firstProgress = Math.min(1, points / firstMilestone);
  const secondProgress = Math.min(1, points / secondMilestone);

  return (
    <View style={styles.container}>
      <Text style={styles.milestoneTitle}>First Milestone: 10 Tasks</Text>
      <ProgressBar progress={firstProgress} />
      {points >= firstMilestone && (
        <AchievementItem title="First Medal Achieved!" iconName="medal" />
      )}

      <Text style={styles.milestoneTitle}>Second Milestone: 20 Tasks</Text>
      <ProgressBar progress={secondProgress} />
      {points >= secondMilestone && (
        <AchievementItem
          title="Second Medal Achieved!"
          iconName="medal-outline"
        />
      )}

      {points >= secondMilestone && (
        <View style={styles.congratulationMessage}>
          <Text style={styles.congratulationText}>
            Congratulations! You've achieved all the medals!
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
  milestoneTitle: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 20,
    fontWeight: "bold",
    color: "#2c3e50",
  },
});

export default AchievementsScreen;
