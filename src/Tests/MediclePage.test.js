import React from "react";
import { fireEvent, render } from "@testing-library/react-native";
import MedicalPage from "../Components/Screens/MediclePage";

const mockNavigate = jest.fn();
jest.mock("@react-navigation/native", () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
}));

describe("MedicalPage", () => {
  it("navigates to AppointmentScreen when the first button is pressed", () => {
    const { getByText } = render(<MedicalPage />);
    const appointmentButton = getByText("Appointment");
    fireEvent.press(appointmentButton);
    expect(mockNavigate).toHaveBeenCalledWith("AppointmentScreen");
  });

  it("navigates to DiagnosesScreen when the second button is pressed", () => {
    const { getByText } = render(<MedicalPage />);
    const diagnosesButton = getByText("Current Diagnoses");
    fireEvent.press(diagnosesButton);
    expect(mockNavigate).toHaveBeenCalledWith("DiagnosesScreen");
  });

  it("navigates to PrescriptionScreen when the third button is pressed", () => {
    const { getByText } = render(<MedicalPage />);
    const prescriptionButton = getByText("Prescription & Medication");
    fireEvent.press(prescriptionButton);
    expect(mockNavigate).toHaveBeenCalledWith("PrescriptionScreen");
  });
});
