import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ContactForm } from "./ContactForm";
import { NewsletterForm } from "./NewsletterForm";

describe("ContactForm", () => {
  const fields = () => ({
    name: screen.getByLabelText("Name"),
    email: screen.getByLabelText("Email"),
    message: screen.getByLabelText("Message"),
  });
  const send = () => userEvent.click(screen.getByRole("button", { name: "Send message" }));

  it("renders three labelled fields and an enabled submit button", () => {
    render(<ContactForm />);
    const { name, email, message } = fields();
    expect(name).toHaveAttribute("autocomplete", "name");
    expect(email).toHaveAttribute("type", "email");
    expect(message.tagName).toBe("TEXTAREA");
    expect(screen.getByRole("button", { name: "Send message" })).toBeEnabled();
  });

  it("shows an error under every invalid field and a summary", async () => {
    render(<ContactForm />);
    await send();
    expect(await screen.findByText("Please enter your name.")).toBeInTheDocument();
    expect(screen.getByText("Please enter a valid email address.")).toBeInTheDocument();
    expect(screen.getByText("Your message should be at least 10 characters.")).toBeInTheDocument();
    expect(screen.getByText("Please fix the highlighted fields.")).toBeInTheDocument();
    expect(fields().name).toHaveAttribute("aria-invalid", "true");
    expect(fields().name).toHaveClass("border-red-600");
  });

  it("focuses the first invalid field", async () => {
    render(<ContactForm />);
    await send();
    await waitFor(() => expect(fields().name).toHaveFocus());
  });

  it("only flags the fields that are wrong", async () => {
    render(<ContactForm />);
    await userEvent.type(fields().name, "Ada Lovelace");
    await userEvent.type(fields().email, "not-an-email");
    await userEvent.type(fields().message, "A long enough message");
    await send();
    expect(await screen.findByText("Please enter a valid email address.")).toBeInTheDocument();
    expect(screen.queryByText("Please enter your name.")).not.toBeInTheDocument();
    expect(fields().name).toHaveAttribute("aria-invalid", "false");
    await waitFor(() => expect(fields().email).toHaveFocus());
  });

  it("replaces the form with a thank-you on success", async () => {
    render(<ContactForm />);
    await userEvent.type(fields().name, "Ada Lovelace");
    await userEvent.type(fields().email, "ada@example.com");
    await userEvent.type(fields().message, "Do you have rooms in March?");
    await send();
    const status = await screen.findByRole("status");
    expect(status).toHaveTextContent("Message sent");
    expect(status).toHaveTextContent("Thank you, Ada.");
    expect(screen.queryByRole("button", { name: "Send message" })).not.toBeInTheDocument();
  });
});

describe("NewsletterForm", () => {
  const subscribe = () => userEvent.click(screen.getByRole("button", { name: "Subscribe" }));

  it("has an accessible email field", () => {
    render(<NewsletterForm />);
    expect(screen.getByLabelText("Email address")).toHaveAttribute("type", "email");
  });

  it("rejects an empty submit", async () => {
    render(<NewsletterForm />);
    await subscribe();
    expect(await screen.findByRole("alert")).toHaveTextContent("Please enter a valid email address.");
    expect(screen.getByLabelText("Email address")).toHaveAttribute("aria-invalid", "true");
    await waitFor(() => expect(screen.getByLabelText("Email address")).toHaveFocus());
  });

  it("shows the error in a light colour that is readable on the dark footer", async () => {
    render(<NewsletterForm />);
    await subscribe();
    expect(await screen.findByRole("alert")).toHaveClass("text-red-300");
  });

  it("rejects a malformed address", async () => {
    render(<NewsletterForm />);
    await userEvent.type(screen.getByLabelText("Email address"), "ada@");
    await subscribe();
    expect(await screen.findByRole("alert")).toBeInTheDocument();
  });

  it("confirms a valid subscription", async () => {
    render(<NewsletterForm />);
    await userEvent.type(screen.getByLabelText("Email address"), "ada@example.com");
    await subscribe();
    expect(await screen.findByRole("status")).toHaveTextContent("You're on the list.");
    expect(screen.queryByLabelText("Email address")).not.toBeInTheDocument();
  });
});
