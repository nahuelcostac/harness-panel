// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";
import { SkillMarkdown } from "./SkillMarkdown.js";

afterEach(() => {
  cleanup();
});

test("does not load remote images until the user asks for them", async () => {
  const { container } = render(
    <SkillMarkdown body="![Diagram](https://tracker.example.com/pixel.png)" />,
  );

  expect(container.querySelector("img")).toBeNull();
  expect(
    screen.getByText("Remote image “Diagram” from tracker.example.com"),
  ).toBeTruthy();

  await userEvent.click(
    screen.getByRole("button", {
      name: "Load image from tracker.example.com",
    }),
  );

  const image = screen.getByRole("img", { name: "Diagram" });
  expect(image.getAttribute("src")).toBe(
    "https://tracker.example.com/pixel.png",
  );
  expect(image.getAttribute("referrerpolicy")).toBe("no-referrer");
  expect(screen.queryByRole("button", { name: /Load image/ })).toBeNull();
});

test("describes remote images without alt text by their host", () => {
  render(<SkillMarkdown body="![](https://cdn.example.org/a.png)" />);

  expect(screen.getByText("Remote image from cdn.example.org")).toBeTruthy();
  expect(
    screen.getByRole("button", { name: "Load image from cdn.example.org" }),
  ).toBeTruthy();
});

test("loads each remote image independently", async () => {
  const { container } = render(
    <SkillMarkdown
      body={
        "![One](https://a.example.com/1.png)\n\n![Two](https://b.example.com/2.png)"
      }
    />,
  );

  await userEvent.click(
    screen.getByRole("button", { name: "Load image from a.example.com" }),
  );

  const images = container.querySelectorAll("img");
  expect(images).toHaveLength(1);
  expect(images[0]?.getAttribute("alt")).toBe("One");
  expect(
    screen.getByRole("button", { name: "Load image from b.example.com" }),
  ).toBeTruthy();
});

test("shows a placeholder for relative image paths instead of a broken image", () => {
  const { container } = render(
    <SkillMarkdown body={"![Architecture](./docs/architecture.png)"} />,
  );

  expect(container.querySelector("img")).toBeNull();
  expect(screen.getByText("Image not shown: Architecture")).toBeTruthy();
  expect(screen.queryByRole("button")).toBeNull();
});

test("never renders images with unsafe or protocol-relative sources", () => {
  const { container } = render(
    <SkillMarkdown
      body={
        "![](javascript:alert(1))\n\n![Data](data:image/png;base64,AAAA)\n\n![Proto](//evil.example.com/x.png)"
      }
    />,
  );

  expect(container.querySelector("img")).toBeNull();
  expect(screen.queryByRole("button")).toBeNull();
  expect(screen.getByText("Image not shown")).toBeTruthy();
  expect(screen.getByText("Image not shown: Data")).toBeTruthy();
  expect(screen.getByText("Image not shown: Proto")).toBeTruthy();
});

test("does not nest a load button inside links such as badges", () => {
  const { container } = render(
    <SkillMarkdown body="[![Build](https://img.example.com/badge.svg)](https://ci.example.com/)" />,
  );

  const link = screen.getByRole("link");
  expect(link.getAttribute("href")).toBe("https://ci.example.com/");
  expect(link.textContent).toBe("Remote image “Build” from img.example.com");
  expect(container.querySelector("img")).toBeNull();
  expect(container.querySelector("a button")).toBeNull();
  expect(screen.queryByRole("button")).toBeNull();
});
