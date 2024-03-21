import React from "react";
import { renderHook, act } from "@testing-library/react-hooks";
import { TaskProvider, useTasks } from "./src/Components/API/TaskContext";

describe("Task addition", () => {
  it("adds a new task", () => {
    // Wrapper component that provides context
    const wrapper = ({ children }) => <TaskProvider>{children}</TaskProvider>;

    // Render the hook with wrapper
    const { result } = renderHook(() => useTasks(), { wrapper });

    // Initial tasks length should be 0
    expect(result.current.tasks.length).toBe(0);

    // Define a new task
    const newTask = {
      title: "Test Task",
      info: "This is a test task",
    };

    // Act: Add a new task
    act(() => {
      result.current.addTask(newTask);
    });

    // There should be 1 task in the array now
    expect(result.current.tasks.length).toBe(1);

    // Verify the task content
    expect(result.current.tasks[0].title).toBe(newTask.title);
    expect(result.current.tasks[0].info).toBe(newTask.info);
  });
});
