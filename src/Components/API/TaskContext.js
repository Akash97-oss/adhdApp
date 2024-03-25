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
      priority: task.priority || 1,
    };
    setTasks((currentTasks) => [...currentTasks, newTask]);
  };

  const updateTask = (taskId, updates) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, ...updates } : task
      )
    );
  };

  const deleteTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );

    const newPoints = points + 1;
    setPoints(newPoints);
  };

  const completeTask = (taskId) => {};

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        deleteTask,
        updateTask,
        completeTask,
        points,
        achievements,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
//export default useTasks;
