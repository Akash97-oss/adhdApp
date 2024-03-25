import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import Timer from "../Components/Screens/Timer";

describe("Timer", () => {
  it("renders correctly", () => {
    const { getByText } = render(<Timer />);
    expect(getByText("25:00")).toBeTruthy();
  });

  it("toggles timer active state on start/pause button press", () => {
    const { getByText } = render(<Timer />);
    const toggleButton = getByText("Start");
    fireEvent.press(toggleButton);
    expect(getByText("Pause")).toBeTruthy();
  });

  it("resets to initial time on restart button press", () => {
    const { getByText } = render(<Timer />);

    const toggleButton = getByText("Start");
    fireEvent.press(toggleButton);

    jest.advanceTimersByTime(3000);

    const resetButton = getByText("Restart");
    fireEvent.press(resetButton);

    expect(getByText("25:00")).toBeTruthy();
  });
});

beforeAll(() => {
  jest.useFakeTimers();
});

afterAll(() => {
  jest.clearAllTimers();
});
