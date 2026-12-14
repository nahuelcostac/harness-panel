// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, expect, test } from "vitest";
import { TextField } from "./Fields.js";

afterEach(() => {
  cleanup();
});

function SensitiveField({ initial = "" }: { initial?: string }) {
  const [value, setValue] = useState(initial);
  return (
    <>
      <TextField
        label="mcpFormArgument"
        sensitive
        type="password"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="button" onClick={() => setValue("")}>
        Reset
      </button>
      <output>{value.length}</output>
    </>
  );
}

test("keeps a sensitive value out of the serialized HTML", async () => {
  const user = userEvent.setup();
  const secret = "synthetic-sensitive-value";
  const { container } = render(<SensitiveField />);
  const field = screen.getByLabelText<HTMLInputElement>("Argument");

  await user.type(field, secret);

  expect(field.value).toBe(secret);
  expect(screen.getByRole("status").textContent).toBe(String(secret.length));
  expect(field.hasAttribute("value")).toBe(false);
  expect(container.outerHTML).not.toContain(secret);
});

test("syncs value changes made by the form into a sensitive field", async () => {
  const user = userEvent.setup();
  render(<SensitiveField initial="prefilled" />);
  const field = screen.getByLabelText<HTMLInputElement>("Argument");

  expect(field.value).toBe("prefilled");
  expect(field.hasAttribute("value")).toBe(false);

  await user.click(screen.getByRole("button", { name: "Reset" }));
  expect(field.value).toBe("");
});

test("leaves regular fields controlled", () => {
  render(<TextField label="mcpFormCommand" value="node" onChange={() => {}} />);
  const field = screen.getByLabelText<HTMLInputElement>("Command");
  expect(field.value).toBe("node");
  expect(field.getAttribute("value")).toBe("node");
});
