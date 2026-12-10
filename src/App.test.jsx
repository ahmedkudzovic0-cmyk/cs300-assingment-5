import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { expect, test, vi } from "vitest";
import App from "./App.jsx";

test("shows loading then list of books", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => ({
    ok: true,
    json: async () => [{ id: "1", title: "Test Book", author: "Test Author" }]
  })));
  render(<MemoryRouter initialEntries={["/books"]}><App /></MemoryRouter>);
  expect(screen.getByRole("status")).toHaveTextContent("Loading...");
  expect(await screen.findByText("Test Book")).toBeInTheDocument();
});

test("shows not-found page for unknown path", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, json: async () => [] })));
  render(<MemoryRouter initialEntries={["/unknown"]}><App /></MemoryRouter>);
  expect(await screen.findByRole("heading", { name: "Page not found" })).toBeInTheDocument();
});