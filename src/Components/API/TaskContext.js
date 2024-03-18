import React, { createContext, useState, useContext } from "react";

const TaskContext = createContext();

export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [points, setPoints] = useState(0);
  const [hasAchievement, setHasAchievement] = useState(false);

  const addTask = (task) => {
    const newTask = {
      ...task,
      id: Math.random().toString(36).substring(2, 9),
    };
    setTasks((currentTasks) => [...currentTasks, newTask]);
  };

  const deleteTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );
  };

  const completeTask = (taskId) => {
    deleteTask(taskId);

    const newPoints = points + 1;
    console.log(
      `Completing task. Previous points: ${points}, New points: ${newPoints}`
    );

    setPoints(newPoints);

    if (newPoints >= 100 && !hasAchievement) {
      console.log("Achievement unlocked!");
      setHasAchievement(true);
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
        hasAchievement,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
