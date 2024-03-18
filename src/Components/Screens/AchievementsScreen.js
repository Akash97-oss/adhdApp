import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTasks } from "../API/TaskContext";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const AchievementsScreen = () => {
  const { points, hasAchievement } = useTasks();

  console.log(
    `Rendering AchievementsScreen. Points: ${points}, hasAchievement: ${hasAchievement}`
  );

  return (
    <View style={styles.container}>
      <Text>Points: {points}</Text>
      {hasAchievement && (
        <View>
          <Text>Congratulations! You've earned a medal!</Text>
          <AchievementIcon />
        </View>
      )}
    </View>
  );
};

const AchievementIcon = () => (
  <MaterialCommunityIcons name="trophy-award" size={24} color="gold" />
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
  },
});

export default AchievementsScreen;
