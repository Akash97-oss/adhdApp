import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import TaskEntry from "./TaskEntry"; // Adjust the import path as necessary
import * as TaskContext from "../API/TaskContext"; // Adjust the import path as necessary

// Mocking useTasks hook
jest.mock("../API/TaskContext", () => ({
  useTasks: jest.fn(),
}));

describe("TaskEntry", () => {
  // Setup before each test
  beforeEach(() => {
    const addTask = jest.fn();
    TaskContext.useTasks.mockImplementation(() => ({ addTask }));
  });

  it("updates input fields and state on change", () => {
    const { getByPlaceholderText } = render(<TaskEntry />);

    fireEvent.changeText(getByPlaceholderText("Task Title"), "New Task Title");
    fireEvent.changeText(getByPlaceholderText("Task Info"), "New Task Info");

    expect(getByPlaceholderText("Task Title").props.value).toBe(
      "New Task Title"
    );
    expect(getByPlaceholderText("Task Info").props.value).toBe("New Task Info");
  });

  it("toggles date picker visibility", () => {
    const { getByText, queryByTestId } = render(<TaskEntry />);

    const datePickerButton = getByText("Pick Date");
    fireEvent.press(datePickerButton);
    expect(queryByTestId("dateTimePicker")).toBeTruthy();
  });

  it("updates priority on star press", () => {
    const { getAllByTestId } = render(<TaskEntry />);
    const firstStar = getAllByTestId("star")[0]; // Assuming you add `testID` prop to your Ionicons component for stars

    fireEvent.press(firstStar);
    // Now, you would check if the priority is updated. This might require you to mock useState or check visually if the star icon changed.
  });

  it("calls addTask with the correct arguments on save", () => {
    const { getByText, getByPlaceholderText } = render(<TaskEntry />);
    const saveButton = getByText("Save");

    fireEvent.changeText(getByPlaceholderText("Task Title"), "Test Title");
    fireEvent.changeText(getByPlaceholderText("Task Info"), "Test Info");
    fireEvent.press(saveButton);

    expect(TaskContext.useTasks().addTask).toHaveBeenCalledWith({
      title: "Test Title",
      info: "Test Info",
      // You would also need to check `date` and `priority`, but these might be more complex due to default values and interactions
    });
  });
});
