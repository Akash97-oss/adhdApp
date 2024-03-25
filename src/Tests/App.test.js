import React from "react";
import { render } from "@testing-library/react-native";
import HomePage from "../HomePage"; // Adjust the import path as necessary
import { useTasks } from "../API/TaskContext"; // Adjust the import path as necessary

// Mocking useTasks hook
jest.mock("../API/TaskContext", () => ({
  useTasks: jest.fn(),
}));

// Mocking Ionicons
jest.mock("react-native-vector-icons/Ionicons", () => "Ionicons");

// Mocking useNavigation from @react-navigation/native
jest.mock("@react-navigation/native", () => ({
  useNavigation: () => ({
    navigate: jest.fn(),
    setOptions: jest.fn(),
    toggleDrawer: jest.fn(),
  }),
}));

describe("HomePage Component", () => {
  it("renders a task title correctly", () => {
    // Setup a dummy task
    const dummyTasks = [
      {
        id: "1",
        title: "Task 1",
        priority: 1,
        date: "2021-01-01",
        info: "Info 1",
      },
    ];

    useTasks.mockImplementation(() => ({
      tasks: dummyTasks,
      deleteTask: jest.fn(),
    }));

    const { getByText } = render(<HomePage />);

    // Verify the task title is displayed
    expect(getByText("Task 1")).toBeTruthy();
  });
});
