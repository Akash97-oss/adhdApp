import React from "react";
import { fireEvent, render } from "@testing-library/react-native";
import TaskEntry from "../Components/Screens/TaskEntrys";
import { TaskProvider } from "../API/TaskContext";

jest.mock("@expo/vector-icons/Ionicons", () => "Ionicons");

const addTaskMock = jest.fn();

jest.mock("../API/TaskContext", () => ({
  useTasks: () => ({
    addTask: addTaskMock,
  }),
}));

describe("TaskEntry", () => {
  it("allows entry of task title and info", () => {
    const { getByPlaceholderText } = render(
      <TaskProvider>
        <TaskEntry />
      </TaskProvider>
    );

    fireEvent.changeText(getByPlaceholderText("Task Title"), "New Task Title");
    fireEvent.changeText(getByPlaceholderText("Task Info"), "New Task Info");

    expect(getByPlaceholderText("Task Title").props.value).toBe(
      "New Task Title"
    );
    expect(getByPlaceholderText("Task Info").props.value).toBe("New Task Info");
  });

  it("shows date picker when pick date button is pressed", () => {
    const { getByText, getByTestId } = render(
      <TaskProvider>
        <TaskEntry />
      </TaskProvider>
    );

    fireEvent.press(getByText("Pick Date"));

    expect(getByTestId("dateTimePicker")).toBeTruthy();
  });

  it("saves the task when save button is pressed", () => {
    const { getByText, getByPlaceholderText } = render(
      <TaskProvider>
        <TaskEntry />
      </TaskProvider>
    );

    fireEvent.changeText(getByPlaceholderText("Task Title"), "New Task Title");
    fireEvent.changeText(getByPlaceholderText("Task Info"), "New Task Info");
    fireEvent.press(getByText("Save"));

    expect(addTaskMock).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "New Task Title",
        info: "New Task Info",
      })
    );
  });
});
