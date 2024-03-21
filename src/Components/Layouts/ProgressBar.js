import React from "react";
import { View, Text, StyleSheet } from "react-native";

const ProgressBar = ({ progress }) => {
  const width = `${(progress * 100).toFixed(0)}%`;
  console.log(`Current progress: ${width}`);

  return (
    <View style={styles.progressBarContainer}>
      <View style={[styles.progressBarFill, { width }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  progressBarContainer: {
    height: 20,
    width: "100%",
    backgroundColor: "#e0e0e0",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#3498db",
    borderRadius: 10,
  },
});

export default ProgressBar;
