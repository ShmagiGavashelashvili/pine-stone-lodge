import { describe, expect, it } from "vitest";
import { initialFormState } from "@/lib/form";
import { submitContact, subscribeNewsletter } from "./actions";

function form(values: Record<string, string>): FormData {
  const data = new FormData();
  for (const [k, v] of Object.entries(values)) data.set(k, v);
  return data;
}

describe("submitContact", () => {
  const valid = { name: "Ada Lovelace", email: "ada@example.com", message: "Do you have a room in March?" };

  it("greets the guest by first name on success", async () => {
    const state = await submitContact(initialFormState, form(valid));
    expect(state.status).toBe("success");
    expect(state.message).toContain("Ada");
    expect(state.message).not.toContain("Lovelace");
  });

  it("reports one error per invalid field", async () => {
    const state = await submitContact(initialFormState, form({ name: "A", email: "nope", message: "short" }));
    expect(state.status).toBe("error");
    expect(Object.keys(state.errors).sort()).toEqual(["email", "message", "name"]);
    expect(state.message).toBe("Please fix the highlighted fields.");
  });

  it("trims whitespace before validating", async () => {
    const state = await submitContact(initialFormState, form({ ...valid, name: "   " }));
    expect(state.errors.name).toBeDefined();
  });

  it("treats missing fields as invalid", async () => {
    const state = await submitContact(initialFormState, form({}));
    expect(state.status).toBe("error");
  });
});

describe("subscribeNewsletter", () => {
  it("accepts a valid email", async () => {
    const state = await subscribeNewsletter(initialFormState, form({ email: "ada@example.com" }));
    expect(state).toMatchObject({ status: "success", errors: {} });
  });

  it("rejects an invalid email", async () => {
    const state = await subscribeNewsletter(initialFormState, form({ email: "ada@" }));
    expect(state.status).toBe("error");
    expect(state.errors.email).toBe("Please enter a valid email address.");
  });
});
