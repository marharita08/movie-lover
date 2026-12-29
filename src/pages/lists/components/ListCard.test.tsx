import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ListStatus } from "@/const/list-status";
import { en } from "@/const/translations/en";
import type { ListResponse } from "@/types";

import { ListCard } from "./ListCard";

vi.mock("@/hooks", () => ({
  useTranslation: () => ({ t: (k: keyof typeof en) => en[k] || k }),
}));

vi.mock("react-router-dom", () => ({
  generatePath: (path: string) => path,
  Link: ({ children }: { children: React.ReactNode }) => <a>{children}</a>,
}));

vi.mock("./DeleteListDialog", () => ({
  DeleteListDialog: () => <button data-testid="delete-list" />,
}));

const list: ListResponse = {
  id: "list-1",
  name: "Watchlist",
  totalItems: 165,
  status: ListStatus.COMPLETED,
  errorMessage: null,
  createdAt: "2026-12-01T00:00:00.000Z",
  updatedAt: "2026-12-01T00:00:00.000Z",
};

describe("ListCard", () => {
  it("shows the item count as a bare number in the name row", () => {
    render(<ListCard list={list} />);

    const count = screen.getByTestId("list-total-items");
    expect(count).toHaveTextContent(/^165$/);
    expect(count.parentElement).toHaveTextContent("Watchlist165");
    expect(count.closest("div")).toContainElement(
      screen.getByTestId("delete-list"),
    );
  });
});
