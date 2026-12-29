import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { en } from "@/const/translations/en";

import { MessageInput } from "./MessageInput";

vi.mock("lucide-react", () => ({
  Send: () => <div data-testid="send-icon">Send Icon</div>,
}));

vi.mock("@/hooks", async () => {
  const { useForm } = await import("react-hook-form");
  const { zodResolver } = await import("@hookform/resolvers/zod");
  return {
    useTranslation: () => ({ t: (k: keyof typeof en) => en[k] || k }),
    useIsMobile: () => false,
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
  };
});

vi.mock("@/components", async () => {
  const React = await import("react");
  return {
    Button: ({
      children,
      disabled,
      type,
    }: {
      children: React.ReactNode;
      disabled?: boolean;
      type?: "submit" | "button";
    }) => (
      <button disabled={disabled} type={type} data-testid="send-button">
        {children}
      </button>
    ),
    Textarea: React.forwardRef<
      HTMLTextAreaElement,
      React.TextareaHTMLAttributes<HTMLTextAreaElement>
    >(({ onKeyDown, ...props }, ref) => (
      <textarea
        ref={ref}
        data-testid="message-textarea"
        aria-label="Message input"
        onKeyDown={onKeyDown}
        {...props}
      />
    )),
    InputError: ({ error }: { error?: string }) =>
      error ? <div data-testid="input-error">{error}</div> : null,
  };
});

describe("MessageInput", () => {
  const onSend = vi.fn();
  const user = userEvent.setup();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderComponent = (isStreaming = false) =>
    render(<MessageInput isStreaming={isStreaming} onSend={onSend} />);

  describe("Rendering", () => {
    it("should render textarea with correct placeholder", () => {
      renderComponent();

      expect(screen.getByTestId("message-textarea")).toHaveAttribute(
        "placeholder",
        en.AI_CHAT_INPUT_PLACEHOLDER,
      );
    });

    it("should render send button", () => {
      renderComponent();

      expect(screen.getByTestId("send-button")).toBeInTheDocument();
      expect(screen.getByTestId("send-icon")).toBeInTheDocument();
    });

    it("should not render error message initially", () => {
      renderComponent();

      expect(screen.queryByTestId("input-error")).not.toBeInTheDocument();
    });
  });

  describe("Disabled state", () => {
    it("should disable textarea while streaming", () => {
      renderComponent(true);

      expect(screen.getByTestId("message-textarea")).toBeDisabled();
    });

    it("should disable button when message is empty", () => {
      renderComponent();

      expect(screen.getByTestId("send-button")).toBeDisabled();
    });

    it("should disable button while streaming", () => {
      renderComponent(true);

      expect(screen.getByTestId("send-button")).toBeDisabled();
    });

    it("should enable button when message is valid", async () => {
      renderComponent();

      await user.type(screen.getByTestId("message-textarea"), "Valid message");

      await waitFor(() => {
        expect(screen.getByTestId("send-button")).not.toBeDisabled();
      });
    });
  });

  describe("Form submission", () => {
    it("should send trimmed message and clear the input", async () => {
      renderComponent();

      const textarea = screen.getByTestId("message-textarea");
      await user.type(textarea, "  Test message  ");
      await user.click(screen.getByTestId("send-button"));

      await waitFor(() => {
        expect(onSend).toHaveBeenCalledWith("Test message", {
          onFailed: expect.any(Function),
        });
      });
      expect(textarea).toHaveValue("");
    });

    it("should not send empty message", async () => {
      renderComponent();

      await user.click(screen.getByTestId("send-button"));

      expect(onSend).not.toHaveBeenCalled();
    });

    it("should restore the message when sending fails", async () => {
      renderComponent();

      const textarea = screen.getByTestId("message-textarea");
      await user.type(textarea, "Test message");
      await user.click(screen.getByTestId("send-button"));

      await waitFor(() => {
        expect(onSend).toHaveBeenCalled();
      });

      await act(async () => {
        onSend.mock.calls[0][1].onFailed();
      });

      expect(textarea).toHaveValue("Test message");
    });

    it("should show an error for a too long message", async () => {
      renderComponent();

      const textarea = screen.getByTestId("message-textarea");
      await act(async () => {
        await user.click(textarea);
        await user.paste("a".repeat(1001));
      });
      await user.click(screen.getByTestId("send-button"));

      await waitFor(() => {
        expect(screen.getByTestId("input-error")).toBeInTheDocument();
      });
      expect(onSend).not.toHaveBeenCalled();
    });
  });

  describe("Keyboard interactions", () => {
    it("should submit on Enter key", async () => {
      renderComponent();

      await user.type(
        screen.getByTestId("message-textarea"),
        "Test message{Enter}",
      );

      await waitFor(() => {
        expect(onSend).toHaveBeenCalled();
      });
    });

    it("should not submit on Shift+Enter", async () => {
      renderComponent();

      await user.type(
        screen.getByTestId("message-textarea"),
        "Test message{Shift>}{Enter}{/Shift}",
      );

      expect(onSend).not.toHaveBeenCalled();
    });
  });
});
