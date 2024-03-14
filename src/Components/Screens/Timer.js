// Timer.js
import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Button } from "react-native";

const Timer = () => {
  // Set the initial countdown time (25 minutes in seconds)
  const initialTime = 25 * 60;
  const [seconds, setSeconds] = useState(initialTime);

  useEffect(() => {
    if (seconds > 0) {
      const timer = setInterval(() => {
        setSeconds(seconds - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [seconds]);

  const formatTime = () => {
    const getMinutes = Math.floor(seconds / 60);
    const getSeconds = `0${seconds % 60}`.slice(-2);
    return `${getMinutes}:${getSeconds}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>{formatTime()}</Text>
      {/* You can add start, stop, reset buttons here */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  timer: {
    fontSize: 48,
    fontWeight: "bold",
  },
  // ... any additional styles you want
});

export default Timer;
