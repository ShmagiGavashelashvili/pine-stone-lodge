import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import type { FormState } from "@/lib/form";
import { useServerForm } from "./useServerForm";

const fail = async (): Promise<FormState> => ({ status: "error", message: "Bad", errors: { email: "Invalid email" } });
const succeed = async (): Promise<FormState> => ({ status: "success", message: "Done", errors: {} });

function Harness({ action }: { action: (p: FormState, f: FormData) => Promise<FormState> }) {
  const { state, pending, formRef, formAction, field, labelFor, error } = useServerForm(action);
  return (
    <form ref={formRef} action={formAction}>
      <input aria-label="first" />
      <label htmlFor={labelFor("email")}>Email</label>
      <input {...field("email")} />
      {error("email")}
      <input {...field("other")} aria-label="other" />
      <button>Go</button>
      <output>{`${state.status}|${pending}`}</output>
    </form>
  );
}

describe("useServerForm", () => {
  it("starts idle with valid, unlabelled-error fields", () => {
    render(<Harness action={succeed} />);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("name", "email");
    expect(input).toHaveAttribute("aria-invalid", "false");
    expect(input).not.toHaveAttribute("aria-describedby");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("idle|false");
  });

  it("marks the failing field, links its error and focuses it", async () => {
    render(<Harness action={fail} />);
    await userEvent.click(screen.getByRole("button", { name: "Go" }));
    const input = await screen.findByLabelText("Email");
    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Invalid email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-describedby", alert.id);
    await waitFor(() => expect(input).toHaveFocus());
    // fields without an error stay valid
    expect(screen.getByLabelText("other")).toHaveAttribute("aria-invalid", "false");
  });

  it("reports success without errors", async () => {
    render(<Harness action={succeed} />);
    await userEvent.click(screen.getByRole("button", { name: "Go" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("success|false"));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
