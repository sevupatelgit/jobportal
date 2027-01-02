import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import Header from "./Header";
import Login from "../pages/Login";

function HeaderAndRoutes() {
  useLocation();

  return (
    <>
      <Header />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<p>Home</p>} />
      </Routes>
    </>
  );
}

describe("Header", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  test("shows separate Client and Admin buttons for a client admin", () => {
    window.localStorage.setItem("jobconnect-admin-authenticated", "true");
    window.localStorage.setItem("jobconnect-admin-role", "Company Admin");

    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    expect(screen.getByRole("link", { name: "Client" })).toHaveAttribute(
      "href",
      "/login"
    );
    expect(screen.getByRole("link", { name: "Admin" })).toHaveAttribute("href", "/admin/dashboard");
  });

  test("shows separate Client and Admin buttons for a super admin", () => {
    window.localStorage.setItem("jobconnect-admin-authenticated", "true");
    window.localStorage.setItem("jobconnect-admin-role", "Super Admin");

    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    expect(screen.getByRole("link", { name: "Client" })).toHaveAttribute(
      "href",
      "/login"
    );
    expect(screen.getByRole("link", { name: "Admin" })).toHaveAttribute(
      "href",
      "/admin/dashboard"
    );
  });

  test("shows Client and Admin login buttons for visitors", () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    expect(screen.getByRole("link", { name: "Client" })).toHaveAttribute("href", "/login");
    expect(screen.getByRole("link", { name: "Admin" })).toHaveAttribute("href", "/admin/login");
  });

  test("shows the registered client name beside Client after login", async () => {
    window.localStorage.setItem(
      "jobconnect-users",
      JSON.stringify([
        { name: "Asha Patel", email: "asha@example.com" }
      ])
    );
    jest.spyOn(window, "alert").mockImplementation(() => {});

    render(
      <MemoryRouter initialEntries={["/login"]}>
        <HeaderAndRoutes />
      </MemoryRouter>
    );

    await userEvent.type(
      screen.getByPlaceholderText("example@gmail.com"),
      "asha@example.com"
    );
    await userEvent.type(
      screen.getByPlaceholderText("Enter your password"),
      "password123"
    );
    await userEvent.click(screen.getByRole("button", { name: "Login Now" }));

    expect(
      await screen.findByRole("link", { name: "Client Hi, Asha Patel" })
    ).toHaveAttribute("href", "/login");
  });
});
