import React from "react";
import { render } from "@testing-library/react-native";
import AchievementsScreen from "../Components/Screens/AchievementsScreen";

jest.mock("../../API/TaskContext", () => ({
  useTasks: () => ({
    achievements: [{ title: "Completed 10 tasks", id: 1 }],
    points: 15,
  }),
}));

jest.mock("../Layouts/ProgressBar", () => "ProgressBar");
jest.mock("../Layouts/AchievementItem", () => "AchievementItem");

describe("AchievementsScreen", () => {
  it("displays the progress bar and achievements", () => {
    const { getByText, getAllByText } = render(<AchievementsScreen />);

    expect(getByText("First Milestone: 10 Tasks")).toBeTruthy();
    expect(getByText("Second Milestone: 20 Tasks")).toBeTruthy();

    const achievementTitles = getAllByText(/Medal Achieved!/i);
    expect(achievementTitles.length).toBe(1);
  });

  it("displays congratulations message when all milestones are achieved", () => {
    useTasks.mockImplementation(() => ({
      achievements: [{ title: "Completed 20 tasks", id: 2 }],
      points: 25,
    }));

    const { getByText } = render(<AchievementsScreen />);

    expect(
      getByText("Congratulations! You've achieved all the medals!")
    ).toBeTruthy();
  });
});
