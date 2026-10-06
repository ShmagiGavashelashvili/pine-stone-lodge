import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { formAction, initialFormState } from "./form";

const schema = z.object({
  name: z.string().trim().min(2, "Name too short."),
  email: z.string().trim().email("Bad email."),
});

function formData(entries: Record<string, string>): FormData {
  const fd = new FormData();
  for (const [k, v] of Object.entries(entries)) fd.set(k, v);
  return fd;
}

describe("formAction", () => {
  it("runs the handler with parsed data and returns a success state", async () => {
    const handler = vi.fn(async (data: z.infer<typeof schema>) => `Thanks ${data.name}`);
    const action = formAction(schema, handler);
    const state = await action(initialFormState, formData({ name: "  Jane ", email: "jane@example.com" }));
    expect(handler).toHaveBeenCalledWith({ name: "Jane", email: "jane@example.com" });
    expect(state).toEqual({ status: "success", message: "Thanks Jane", errors: {} });
  });

  it("returns field errors and does not run the handler when invalid", async () => {
    const handler = vi.fn(() => "ok");
    const action = formAction(schema, handler, { invalidMessage: "Fix the fields." });
    const state = await action(initialFormState, formData({ name: "J", email: "nope" }));
    expect(handler).not.toHaveBeenCalled();
    expect(state).toEqual({
      status: "error",
      message: "Fix the fields.",
      errors: { name: "Name too short.", email: "Bad email." },
    });
  });

  it("treats missing fields as invalid", async () => {
    const action = formAction(schema, () => "ok");
    const state = await action(initialFormState, formData({}));
    expect(state.status).toBe("error");
    expect(Object.keys(state.errors).sort()).toEqual(["email", "name"]);
  });

  it("keeps only the first error per field", async () => {
    const twoRules = z.object({ pw: z.string().min(8, "Too short.").regex(/\d/, "Needs a digit.") });
    const action = formAction(twoRules, () => "ok");
    const state = await action(initialFormState, formData({ pw: "abc" }));
    expect(state.errors).toEqual({ pw: "Too short." });
  });

  it("ignores unrelated form fields such as framework hidden inputs", async () => {
    const action = formAction(schema, () => "done");
    const state = await action(
      initialFormState,
      formData({ name: "Jane", email: "jane@example.com", $ACTION_ID_abc: "x" }),
    );
    expect(state.status).toBe("success");
  });

  it("defaults the invalid message to an empty string", async () => {
    const action = formAction(schema, () => "ok");
    const state = await action(initialFormState, formData({ name: "", email: "" }));
    expect(state.message).toBe("");
  });
});
