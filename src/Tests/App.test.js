import HomePage from "../Components/Screens/HomePage";
import React from "react";
import { fireEvent, render } from "@testing-library/react-native";
import { useNavigation } from "@react-navigation/native";

jest.mock("@react-navigation/native", () => {
  return {
    ...jest.requireActual("@react-navigation/native"), // extend the actual navigators
    useNavigation: () => ({
      navigate: jest.fn(),
    }),
  };
});

describe("Navigation from HomePage", () => {
  it("navigates to TaskEntrys screen when button pressed", () => {
    const { getByText } = render(<HomePage />);
    const navigate = useNavigation().navigate;

    fireEvent.press(getByText("Go to Task Entries"));
    expect(navigate).toHaveBeenCalledWith("TaskEntrys");
  });
});
