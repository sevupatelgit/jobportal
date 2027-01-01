import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import AdminDashboard from "./Admindashboard";

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
  window.localStorage.setItem("jobconnect-admin-authenticated", "true");
  window.alert = jest.fn();
  window.confirm = jest.fn(() => true);
});

test("adds a job to the current dashboard session", async () => {
  render(<MemoryRouter><AdminDashboard /></MemoryRouter>);

  await userEvent.click(screen.getByRole("button", { name: /jobs/i }));
  await userEvent.click(screen.getByRole("button", { name: "Add Job" }));
  await userEvent.type(screen.getByRole("textbox", { name: "Job title" }), "QA Engineer");
  await userEvent.type(screen.getByRole("textbox", { name: "Company" }), "Northstar");
  await userEvent.type(screen.getByRole("textbox", { name: "Location" }), "Pune");
  await userEvent.click(screen.getByRole("button", { name: "Save Job" }));

  expect(screen.getByText("QA Engineer")).toBeInTheDocument();
});

test("updates an application status in the current dashboard session", async () => {
  render(<MemoryRouter><AdminDashboard /></MemoryRouter>);

  await userEvent.click(screen.getByRole("button", { name: /applications/i }));
  fireEvent.change(screen.getByRole("combobox", { name: "Status for Rahul Patel" }), {
    target: { value: "Rejected" }
  });

  expect(screen.getByText("Rejected", { selector: ".rejected" })).toBeInTheDocument();
});

test("shows client directory summaries and filters its member list", async () => {
  render(<MemoryRouter><AdminDashboard /></MemoryRouter>);

  await userEvent.click(screen.getByRole("button", { name: /manage clients/i }));

  expect(screen.getByRole("heading", { name: "Registered Clients" })).toBeInTheDocument();
  expect(screen.getByText("Active accounts")).toBeInTheDocument();
  expect(within(screen.getAllByRole("article")[1]).getByText("3")).toBeInTheDocument();

  await userEvent.type(
    screen.getByRole("textbox", { name: "Search registered clients" }),
    "Rahul"
  );

  expect(screen.getByLabelText("Showing 1 of 4 clients")).toBeInTheDocument();
  expect(screen.getByText("Rahul Patel")).toBeInTheDocument();
  expect(screen.queryByText("Priya Sharma")).not.toBeInTheDocument();
});
