import React from "react";
import { render, waitFor } from "@testing-library/react-native";
import PrescriptionScreen from "../Components/Screens/PrescriptionScreen";

// Mock Firestore functions and Firestore DB reference
const mockGetDoc = jest.fn();
const mockDoc = jest.fn();
const mockDocResult = {
  exists: jest.fn(() => true),
  data: jest.fn(() => ({ "2021-12-01": "Checkup" })),
};

jest.mock("firebase/firestore", () => ({
  getDoc: (...args) => {
    mockGetDoc(...args);
    return mockDocResult;
  },
  doc: (...args) => {
    mockDoc(...args);
    return {};
  },
}));

jest.mock("../Components/API/FirebaseConfig.js", () => ({
  FIRESTORE_DB: {},
}));

describe("PrescriptionScreen", () => {
  it("fetches and displays appointment data", async () => {
    const { getByText } = render(<PrescriptionScreen />);

    await waitFor(() => {
      expect(mockGetDoc).toHaveBeenCalled();
      expect(getByText("2021-12-01: Checkup")).toBeTruthy();
    });
  });

  it("shows loading state before data is fetched", () => {
    const { getByText } = render(<PrescriptionScreen />);
    expect(getByText("Loading...")).toBeTruthy();
  });
});
