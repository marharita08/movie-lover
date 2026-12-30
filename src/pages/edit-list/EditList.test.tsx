import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { en } from "@/const/translations/en";
import { useList, useListPolling, useUpdateList } from "@/hooks";

import { EditList } from "./EditList";

const mockNavigate = vi.fn();
const mockFile = new File(["content"], "ratings.csv", { type: "text/csv" });

vi.mock("react-router-dom", () => ({
  useNavigate: () => mockNavigate,
  useParams: () => ({ id: "list-1" }),
}));

vi.mock("@/components", async () => {
  const React = await import("react");
  return {
    Button: ({
      children,
      onClick,
      type,
      disabled,
      ...props
    }: {
      children: React.ReactNode;
      onClick?: () => void;
      type?: "button" | "submit" | "reset";
      disabled?: boolean;
      [key: string]: unknown;
    }) => (
      <button onClick={onClick} type={type} disabled={disabled} {...props}>
        {children}
      </button>
    ),
    Input: React.forwardRef<
      HTMLInputElement,
      React.InputHTMLAttributes<HTMLInputElement> & {
        label?: string;
        error?: boolean;
        startIcon?: React.ReactNode;
      }
    >(({ label, error: _error, startIcon: _startIcon, ...props }, ref) => (
      <div>
        {label && <label htmlFor={props.name}>{label}</label>}
        <input id={props.name} ref={ref} {...props} />
      </div>
    )),
    InputError: ({ error }: { error?: string }) =>
      error ? <span data-testid="input-error">{error}</span> : null,
    Label: ({ children }: { children: React.ReactNode }) => (
      <label>{children}</label>
    ),
    FileUploader: ({ onChange }: { onChange: (file: File | null) => void }) => (
      <button
        type="button"
        data-testid="file-uploader"
        onClick={() => onChange(mockFile)}
      />
    ),
    ErrorState: () => <div data-testid="error-state" />,
    LoadingOverlay: () => <div data-testid="loading-overlay" />,
    CreateListLoading: () => <div data-testid="create-list-loading" />,
    Sphere: () => null,
  };
});

vi.mock("@/hooks", async () => {
  const { useForm } = await import("react-hook-form");
  const { zodResolver } = await import("@hookform/resolvers/zod");
  return {
    useTranslation: () => ({ t: (k: keyof typeof en) => en[k] || k }),
    useAppForm: ({
      schema,
      defaultValues,
    }: {
      schema: unknown;
      defaultValues: unknown;
    }) =>
      useForm({
        resolver: zodResolver(schema as never),
        defaultValues: defaultValues as never,
      }),
    useList: vi.fn(),
    useUpdateList: vi.fn(),
    useListPolling: vi.fn(),
  };
});

describe("EditList", () => {
  const mutate = vi.fn();
  const user = userEvent.setup();

  const mockMutation = (state: object = {}) =>
    vi
      .mocked(useUpdateList)
      .mockReturnValue({ mutate, isPending: false, ...state } as never);

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useList).mockReturnValue({
      data: { id: "list-1", name: "Watchlist" },
      isLoading: false,
    } as never);
    mockMutation();
  });

  const succeed = () => act(() => mutate.mock.calls[0][1].onSuccess());

  it("prefills the name and disables saving until something changes", async () => {
    render(<EditList />);

    expect(screen.getByLabelText("Name")).toHaveValue("Watchlist");
    expect(screen.getByTestId("edit-list-submit")).toBeDisabled();

    await user.type(screen.getByLabelText("Name"), "!");
    expect(screen.getByTestId("edit-list-submit")).toBeEnabled();
  });

  it("returns to the lists page after a rename", async () => {
    render(<EditList />);
    await user.type(screen.getByLabelText("Name"), " 2");
    await user.click(screen.getByTestId("edit-list-submit"));

    await waitFor(() =>
      expect(mutate).toHaveBeenCalledWith(
        { id: "list-1", name: "Watchlist 2", file: undefined },
        expect.any(Object),
      ),
    );
    succeed();

    expect(mockNavigate).toHaveBeenCalledWith("/lists");
  });

  it("shows the blocking loader and polls after a file upload", async () => {
    render(<EditList />);
    await user.click(screen.getByTestId("file-uploader"));
    await user.click(screen.getByTestId("edit-list-submit"));

    await waitFor(() =>
      expect(mutate).toHaveBeenCalledWith(
        { id: "list-1", name: "Watchlist", file: mockFile },
        expect.any(Object),
      ),
    );
    succeed();

    expect(screen.getByTestId("create-list-loading")).toBeInTheDocument();
    expect(useListPolling).toHaveBeenLastCalledWith(
      "list-1",
      expect.any(Function),
    );
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it("keeps the entered name after a failed upload", async () => {
    const { rerender } = render(<EditList />);
    await user.type(screen.getByLabelText("Name"), " 2");

    mockMutation({ isPending: true, variables: { file: mockFile } });
    rerender(<EditList />);
    expect(screen.getByTestId("create-list-loading")).toBeInTheDocument();

    mockMutation();
    rerender(<EditList />);
    expect(screen.getByLabelText("Name")).toHaveValue("Watchlist 2");
  });

  it("shows an error when the list cannot be loaded", () => {
    vi.mocked(useList).mockReturnValue({ isLoading: false } as never);
    render(<EditList />);

    expect(screen.getByTestId("error-state")).toBeInTheDocument();
  });
});
