import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { MediaType, MessageAuthor } from "@/const";
import { en } from "@/const/translations/en";
import { type ChatStreamState, useChatHistory } from "@/hooks";
import type { ChatMessageResponse } from "@/types";

import { MessageList } from "./MessageList";

Element.prototype.scrollIntoView = vi.fn();

vi.mock("lucide-react", () => ({
  Bot: () => <div data-testid="bot-icon">Bot</div>,
  User: () => <div data-testid="user-icon">User</div>,
}));

vi.mock("react-intersection-observer", () => ({
  useInView: () => ({
    ref: vi.fn(),
    inView: false,
  }),
}));

vi.mock("react-router-dom", () => ({
  useLocation: () => ({ key: "test-key" }),
}));

vi.mock("@/hooks", () => ({
  useTranslation: () => ({ t: (k: keyof typeof en) => en[k] || k }),
  useChatHistory: vi.fn(),
}));

vi.mock("@/components", () => ({
  Loading: () => <div data-testid="loading">Loading...</div>,
  LoadingBubbles: ({ label }: { label?: string }) => (
    <div data-testid="loading-bubbles">
      Typing...
      {label && <span data-testid="chat-thinking">{label}</span>}
    </div>
  ),
  MediaList: () => <div data-testid="stream-media" />,
}));

vi.mock("@/utils", () => ({
  cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
  formatDateTime: (date: string) => `Formatted: ${date}`,
  getThoughtTitle: (thought: string) => `Title of ${thought}`,
}));

vi.mock("../message-item/MessageItem", () => ({
  MessageItem: ({ message }: { message: ChatMessageResponse }) => (
    <div data-testid={`message-${message.id}`}>
      <p>{message.text}</p>
    </div>
  ),
}));

const idleStream: ChatStreamState = {
  userMessage: null,
  thinking: null,
  mediaItems: null,
  text: "",
  isStreaming: false,
};

const pendingUserMessage: ChatMessageResponse = {
  id: "__optimistic__",
  text: "User is typing...",
  author: MessageAuthor.USER,
  mediaItems: null,
  createdAt: "2024-01-01T10:02:00Z",
};

const streamingState = (
  overrides: Partial<ChatStreamState> = {},
): ChatStreamState => ({
  ...idleStream,
  isStreaming: true,
  userMessage: pendingUserMessage,
  ...overrides,
});

describe("MessageList", () => {
  const mockMessages: ChatMessageResponse[] = [
    {
      id: "1",
      text: "Hello",
      author: MessageAuthor.USER,
      mediaItems: null,
      createdAt: "2024-01-01T10:00:00Z",
    },
    {
      id: "2",
      text: "Hi there!",
      author: MessageAuthor.ASSISTANT,
      mediaItems: null,
      createdAt: "2024-01-01T10:01:00Z",
    },
  ];

  const defaultChatHistoryReturn = {
    data: {
      pages: [
        {
          results: mockMessages,
          total: 2,
          page: 1,
          limit: 20,
          totalPages: 1,
        },
      ],
      pageParams: [undefined],
    },
    fetchNextPage: vi.fn(),
    hasNextPage: false,
    isFetchingNextPage: false,
    isLoading: false,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
    vi.mocked(useChatHistory).mockReturnValue(
      defaultChatHistoryReturn as never,
    );
  });

  describe("Loading state", () => {
    it("should show loading spinner when data is loading", () => {
      vi.mocked(useChatHistory).mockReturnValue({
        ...defaultChatHistoryReturn,
        isLoading: true,
        data: undefined,
      } as never);

      render(<MessageList stream={idleStream} />);

      expect(screen.getByTestId("loading")).toBeInTheDocument();
    });
  });

  describe("Empty state", () => {
    it("should show empty message when no messages exist", () => {
      vi.mocked(useChatHistory).mockReturnValue({
        ...defaultChatHistoryReturn,
        data: {
          pages: [{ results: [], total: 0, page: 1, limit: 20, totalPages: 0 }],
          pageParams: [undefined],
        },
      } as never);

      render(<MessageList stream={idleStream} />);

      expect(screen.getByTestId("no-messages")).toBeInTheDocument();
    });

    it("should not show empty message when pending message exists", () => {
      vi.mocked(useChatHistory).mockReturnValue({
        ...defaultChatHistoryReturn,
        data: {
          pages: [{ results: [], total: 0, page: 1, limit: 20, totalPages: 0 }],
          pageParams: [undefined],
        },
      } as never);

      render(<MessageList stream={streamingState()} />);

      expect(screen.queryByTestId("no-messages")).not.toBeInTheDocument();
    });
  });

  describe("Messages rendering", () => {
    it("should render all messages", () => {
      render(<MessageList stream={idleStream} />);

      expect(screen.getByTestId("message-1")).toBeInTheDocument();
      expect(screen.getByTestId("message-2")).toBeInTheDocument();
      expect(screen.getByTestId("message-1")).toHaveTextContent("Hello");
      expect(screen.getByTestId("message-2")).toHaveTextContent("Hi there!");
    });

    it("should render messages in correct order (reversed from API)", () => {
      render(<MessageList stream={idleStream} />);

      const messages = [
        screen.getByTestId("message-2"),
        screen.getByTestId("message-1"),
      ];
      expect(messages[0]).toHaveTextContent("Hi there!");
      expect(messages[1]).toHaveTextContent("Hello");
    });
  });

  describe("Pending message", () => {
    it("should render optimistic user message when pending", () => {
      render(<MessageList stream={streamingState()} />);

      expect(screen.getByTestId("message-__optimistic__")).toBeInTheDocument();
      expect(screen.getByTestId("message-__optimistic__")).toHaveTextContent(
        "User is typing...",
      );
    });

    it("should show loading bubbles when pending message exists", () => {
      render(<MessageList stream={streamingState()} />);

      expect(screen.getByTestId("loading-bubbles")).toBeInTheDocument();
      const botIcons = screen.getAllByTestId("bot-icon");
      expect(botIcons.length).toBeGreaterThan(0);
    });

    it("should show the thought title inside the loading bubble", () => {
      render(
        <MessageList stream={streamingState({ thinking: "Searching TMDB" })} />,
      );

      expect(screen.getByTestId("loading-bubbles")).toBeInTheDocument();
      expect(screen.getByTestId("chat-thinking")).toHaveTextContent(
        "Title of Searching TMDB",
      );
    });

    it("should show media cards before text arrives", () => {
      render(
        <MessageList
          stream={streamingState({
            mediaItems: [
              {
                id: 1,
                title: "Inception",
                posterPath: null,
                type: MediaType.MOVIE,
              },
            ],
          })}
        />,
      );

      expect(screen.getByTestId("stream-media")).toBeInTheDocument();
      expect(screen.getByTestId("loading-bubbles")).toBeInTheDocument();
    });

    it("should render streamed text as an assistant message", () => {
      render(
        <MessageList
          stream={streamingState({ text: "Here are", thinking: null })}
        />,
      );

      expect(screen.getByTestId("message-__streaming__")).toHaveTextContent(
        "Here are",
      );
      expect(screen.queryByTestId("loading-bubbles")).not.toBeInTheDocument();
    });

    it("should hide the stream once its user message is in history", () => {
      render(
        <MessageList
          stream={streamingState({
            userMessage: mockMessages[0],
            text: "Hi there!",
          })}
        />,
      );

      expect(screen.getAllByTestId("message-1")).toHaveLength(1);
      expect(
        screen.queryByTestId("message-__streaming__"),
      ).not.toBeInTheDocument();
    });

    it("should not show loading bubbles when no pending message", () => {
      render(<MessageList stream={idleStream} />);

      expect(screen.queryByTestId("loading-bubbles")).not.toBeInTheDocument();
    });
  });

  describe("Scroll restoration", () => {
    it("should scroll to bottom on initial load when no saved position", async () => {
      render(<MessageList stream={idleStream} />);

      await waitFor(() => {
        expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({
          behavior: "instant",
        });
      });
    });

    it("should restore saved scroll position when returning to chat", async () => {
      sessionStorage.setItem("scroll_test-key", "300");

      const scrollToMock = vi.fn();
      Object.defineProperty(HTMLElement.prototype, "scrollTo", {
        value: scrollToMock,
        writable: true,
      });

      render(<MessageList stream={idleStream} />);

      await waitFor(() => {
        expect(scrollToMock).toHaveBeenCalledWith(0, 300);
      });
    });
  });

  describe("Pagination", () => {
    it("should show loading indicator when fetching next page", () => {
      vi.mocked(useChatHistory).mockReturnValue({
        ...defaultChatHistoryReturn,
        hasNextPage: true,
        isFetchingNextPage: true,
      } as never);

      render(<MessageList stream={idleStream} />);

      const loadingElements = screen.getAllByTestId("loading");
      expect(loadingElements.length).toBeGreaterThan(0);
    });

    it("should not show pagination loader when no more pages", () => {
      vi.mocked(useChatHistory).mockReturnValue({
        ...defaultChatHistoryReturn,
        hasNextPage: false,
      } as never);

      render(<MessageList stream={idleStream} />);

      const loadingElements = screen.queryAllByTestId("loading");
      expect(loadingElements.length).toBe(0);
    });
  });

  describe("Multiple pages", () => {
    it("should render messages from multiple pages", () => {
      vi.mocked(useChatHistory).mockReturnValue({
        ...defaultChatHistoryReturn,
        data: {
          pages: [
            {
              results: [
                {
                  id: "1",
                  text: "Message 1",
                  author: MessageAuthor.USER,
                  mediaItems: null,
                  createdAt: "2024-01-01T10:00:00Z",
                },
              ],
              total: 2,
              page: 1,
              limit: 1,
              totalPages: 2,
            },
            {
              results: [
                {
                  id: "2",
                  text: "Message 2",
                  author: MessageAuthor.ASSISTANT,
                  mediaItems: null,
                  createdAt: "2024-01-01T10:01:00Z",
                },
              ],
              total: 2,
              page: 2,
              limit: 1,
              totalPages: 2,
            },
          ],
          pageParams: [undefined, 2],
        },
      } as never);

      render(<MessageList stream={idleStream} />);

      expect(screen.getByTestId("message-1")).toBeInTheDocument();
      expect(screen.getByTestId("message-2")).toBeInTheDocument();
    });
  });

  describe("Integration scenarios", () => {
    it("should render messages with pending message and loading bubbles", () => {
      render(<MessageList stream={streamingState()} />);

      expect(screen.getByTestId("message-1")).toHaveTextContent("Hello");
      expect(screen.getByTestId("message-2")).toHaveTextContent("Hi there!");
      expect(screen.getByTestId("loading-bubbles")).toBeInTheDocument();
      expect(screen.getByTestId("loading-bubbles")).toBeInTheDocument();
    });

    it("should handle transition from loading to messages", async () => {
      const { rerender } = render(<MessageList stream={idleStream} />);

      vi.mocked(useChatHistory).mockReturnValue({
        ...defaultChatHistoryReturn,
        isLoading: true,
        data: undefined,
      } as never);

      rerender(<MessageList stream={idleStream} />);
      expect(screen.getByTestId("loading")).toBeInTheDocument();

      vi.mocked(useChatHistory).mockReturnValue({
        ...defaultChatHistoryReturn,
        isLoading: false,
      } as never);

      rerender(<MessageList stream={idleStream} />);

      await waitFor(() => {
        expect(screen.queryByTestId("loading")).not.toBeInTheDocument();
        expect(screen.getByTestId("message-1")).toBeInTheDocument();
      });
    });
  });
});
