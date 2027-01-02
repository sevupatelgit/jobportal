import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ManageClients from "../admin/Manageclients";
import { seedDemoClients } from "./demoClients";

describe("seedDemoClients", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test("adds 12 demo client profiles without replacing existing clients", () => {
    const existingClient = {
      id: "registered-client",
      name: "Registered Client",
      email: "registered@example.com"
    };
    window.localStorage.setItem(
      "jobconnect-users",
      JSON.stringify([existingClient])
    );

    seedDemoClients();

    const users = JSON.parse(window.localStorage.getItem("jobconnect-users"));
    expect(users).toHaveLength(13);
    expect(users[0]).toEqual(existingClient);
    expect(users.filter((user) => user.isDemo)).toHaveLength(12);
    expect(users.find((user) => user.name === "Aarav Sharma").email).toBe(
      "aarav.sharma@example.com"
    );
  });

  test("seeds demo clients only once", () => {
    seedDemoClients();
    seedDemoClients();

    expect(
      JSON.parse(window.localStorage.getItem("jobconnect-users"))
    ).toHaveLength(12);
  });

  test("updates previously seeded demo emails to match client names", () => {
    window.localStorage.setItem(
      "jobconnect-demo-clients-seeded",
      "true"
    );
    window.localStorage.setItem(
      "jobconnect-users",
      JSON.stringify([
        {
          id: "demo-client-01",
          name: "Aarav Sharma",
          email: "demo.client01@example.com",
          isDemo: true
        }
      ])
    );

    seedDemoClients();

    const users = JSON.parse(window.localStorage.getItem("jobconnect-users"));
    expect(users).toHaveLength(12);
    expect(users[0].email).toBe("aarav.sharma@example.com");
  });

  test("shows all 12 demo clients in the admin client directory", () => {
    seedDemoClients();

    const { container } = render(
      <MemoryRouter>
        <ManageClients />
      </MemoryRouter>
    );

    expect(screen.getByText("Aarav Sharma")).toBeInTheDocument();
    expect(screen.getByText("Kiara Reddy")).toBeInTheDocument();
    expect(container.querySelector(".clients-result-count")).toHaveTextContent(
      "Showing 12 of 12"
    );
  });
});
