import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { en } from "@/const/translations/en";
import { useCreateList, useListPolling } from "@/hooks";

import { CreateList } from "./CreateList";

const mockNavigate = vi.fn();
const mockFile = new File(["content"], "ratings.csv", { type: "text/csv" });

vi.mock("react-router-dom", () => ({
  useNavigate: () => mockNavigate,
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
      [key: string]: any;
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
    useCreateList: vi.fn(),
    useListPolling: vi.fn().mockReturnValue({ isProcessing: false }),
  };
});

describe("CreateList", () => {
  const mutate = vi.fn();
  const user = userEvent.setup();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useCreateList).mockReturnValue({
      mutate,
      isPending: false,
    } as never);
    vi.mocked(useListPolling).mockReturnValue({ isProcessing: false } as never);
  });

  it("shows CreateListLoading when isProcessing is true", () => {
    vi.mocked(useListPolling).mockReturnValue({ isProcessing: true } as never);
    render(<CreateList />);
    expect(screen.getByTestId("create-list-loading")).toBeInTheDocument();
  });

  it("renders form when not pending", () => {
    render(<CreateList />);
    expect(screen.getByTestId("create-list-title")).toHaveTextContent(
      "Create List",
    );
  });

  it("navigates back on Back button click", async () => {
    render(<CreateList />);
    await user.click(screen.getByTestId("create-list-back"));
    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  it("shows validation error when name is empty", async () => {
    render(<CreateList />);
    await user.click(screen.getByTestId("create-list-submit"));
    await waitFor(() =>
      expect(screen.getAllByTestId("input-error")).toHaveLength(2),
    );
    expect(mutate).not.toHaveBeenCalled();
  });

  it("calls mutate with form data on valid submit", async () => {
    render(<CreateList />);

    await user.type(screen.getByLabelText("Name"), "My List");
    await user.click(screen.getByTestId("file-uploader"));

    fireEvent.submit(screen.getByRole("form", { name: "create-list-form" }));

    await waitFor(() =>
      expect(mutate).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "My List",
          file: mockFile,
        }),
        expect.objectContaining({ onSuccess: expect.any(Function) }),
      ),
    );
  });
});
