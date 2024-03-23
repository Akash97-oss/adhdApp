import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const AchievementItem = ({ title, iconName }) => (
  <View style={styles.achievementItem}>
    <Text style={styles.achievementText}>{title}</Text>
    <MaterialCommunityIcons name={iconName} size={30} color="#FFD700" />
  </View>
);

const styles = StyleSheet.create({
  achievementItem: {
    flexDirection: "row",
    marginTop: 10,
    padding: 20,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#f8f8f8",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  achievementText: {
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default AchievementItem;
