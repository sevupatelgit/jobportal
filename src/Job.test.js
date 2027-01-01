import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Jobs from "./Job";
import Login from "./pages/Login";

beforeEach(() => {
  window.sessionStorage.clear();
  jest.spyOn(window, "alert").mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

test("requires login before applying and resumes the application after login", async () => {
  render(
    <MemoryRouter initialEntries={["/jobs"]}>
      <Routes>
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </MemoryRouter>
  );

  await userEvent.click(screen.getAllByRole("button", { name: "Apply Now" })[0]);
  expect(screen.getByRole("heading", { name: "Login to Your Account" })).toBeInTheDocument();
  expect(screen.getByText("Log in to continue with your job application.")).toBeInTheDocument();

  await userEvent.type(screen.getByPlaceholderText("example@gmail.com"), "candidate@example.com");
  await userEvent.type(screen.getByPlaceholderText("Enter your password"), "password123");
  fireEvent.click(screen.getByRole("button", { name: "Login Now" }));

  await waitFor(() => {
    expect(screen.getByRole("button", { name: "Applied" })).toBeInTheDocument();
  });
  expect(window.alert).toHaveBeenCalledWith(
    "Application submitted successfully for React JS Developer"
  );
});
