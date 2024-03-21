import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Button } from "react-native";

const Timer = () => {
  const initialTime = 25 * 60;
  const [seconds, setSeconds] = useState(initialTime);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let timer = null;
    if (isActive && seconds > 0) {
      timer = setInterval(() => {
        setSeconds((seconds) => seconds - 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [isActive, seconds]);

  const formatTime = () => {
    const getMinutes = Math.floor(seconds / 60);
    const getSeconds = `0${seconds % 60}`.slice(-2);
    return `${getMinutes}:${getSeconds}`;
  };

  const toggle = () => {
    setIsActive(!isActive);
  };

  const reset = () => {
    setSeconds(initialTime);
    setIsActive(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>{formatTime()}</Text>
      <View style={styles.buttons}>
        <Button title={isActive ? "Pause" : "Start"} onPress={toggle} />
        <Button title="Restart" onPress={reset} color="#FF6347" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#bdc3c7",
  },
  timer: {
    fontSize: 48,
    fontWeight: "bold",
  },
  buttons: {
    flexDirection: "row",
    marginTop: 20,
    justifyContent: "space-around",
    width: "60%",
  },
});

export default Timer;
