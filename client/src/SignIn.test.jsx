import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import SignIn from "./SignIn";

describe("SignIn Component", () => {

  it("should display the Sign In heading", () => {
    render(
      <MemoryRouter>
        <SignIn onLogin={() => {}} />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: "Sign In" })
    ).toBeInTheDocument();
  });

  it("should display email and password fields", () => {
    render(
      <MemoryRouter>
        <SignIn onLogin={() => {}} />
      </MemoryRouter>
    );

    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });

  it("should allow users to enter their email and password", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <SignIn onLogin={() => {}} />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText("Email");
    const passwordInput = screen.getByLabelText("Password");

    await user.type(emailInput, "student@example.com");
    await user.type(passwordInput, "TestPassword123");

    expect(emailInput).toHaveValue("student@example.com");
    expect(passwordInput).toHaveValue("TestPassword123");
  });

});