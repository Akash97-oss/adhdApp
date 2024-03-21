import React, { createContext, useState, useContext } from "react";

const TaskContext = createContext();

export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [points, setPoints] = useState(0);

  const [achievements, setAchievements] = useState([]);

  const addTask = (task) => {
    const newTask = {
      ...task,
      id: Math.random().toString(36).substring(2, 9),
    };
    setTasks((currentTasks) => [...currentTasks, newTask]);
  };
  const updateTask = (taskId, updates) => {
    setTasks((currentTasks) => {
      return currentTasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, ...updates };
        }
        return task;
      });
    });
  };
  const deleteTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );
    const newPoints = points + 1;
    setPoints(newPoints);
  };

  const completeTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );
    const newPoints = points + 1;
    setPoints(newPoints);

    if (
      newPoints >= totalTasksForAchievement &&
      !achievements.includes("First Medal")
    ) {
      console.log("First achievement unlocked!");
      setAchievements([...achievements, "First Medal"]);
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        deleteTask,
        completeTask,
        points,
        achievements,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
