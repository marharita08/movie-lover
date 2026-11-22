import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { MessageAuthor, QueryKey } from "@/const";
import { chatService } from "@/services";
import {
  type ChatMessageResponse,
  type ChatStreamEvent,
  ChatStreamEventType,
  HttpException,
} from "@/types";

import { toast } from "../use-toast/useToast";
import { useChatStream } from "./useChatStream";

const invalidateQueries = vi.fn().mockResolvedValue(undefined);

vi.mock("@tanstack/react-query", () => ({
  useQueryClient: () => ({ invalidateQueries }),
}));

vi.mock("@/services", () => ({
  chatService: { streamMessage: vi.fn() },
}));

vi.mock("../use-toast/useToast", () => ({
  toast: vi.fn(),
}));

vi.mock("../use-translation/useTranslation", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

const userMessage: ChatMessageResponse = {
  id: "user-1",
  text: "Recommend a thriller",
  author: MessageAuthor.USER,
  mediaItems: null,
  createdAt: "2024-01-01T10:00:00Z",
};

const assistantMessage: ChatMessageResponse = {
  id: "assistant-1",
  text: "Try Se7en",
  author: MessageAuthor.ASSISTANT,
  mediaItems: null,
  createdAt: "2024-01-01T10:00:05Z",
};

const mockStream = (events: ChatStreamEvent[]) => {
  vi.mocked(chatService.streamMessage).mockImplementation(
    async (_data, { onEvent }) => events.forEach(onEvent),
  );
};

describe("useChatStream", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("accumulates deltas and clears thinking once text arrives", async () => {
    const { result } = renderHook(() => useChatStream());
    vi.mocked(chatService.streamMessage).mockImplementationOnce(
      async (_data, { onEvent }) => {
        act(() => {
          onEvent({
            type: ChatStreamEventType.USER_MESSAGE,
            data: userMessage,
          });
          onEvent({
            type: ChatStreamEventType.THINKING,
            data: { text: "Searching" },
          });
        });
        expect(result.current.state.thinking).toBe("Searching");
        act(() => {
          onEvent({ type: ChatStreamEventType.DELTA, data: { text: "Try " } });
          onEvent({ type: ChatStreamEventType.DELTA, data: { text: "Se7en" } });
        });
        expect(result.current.state.text).toBe("Try Se7en");
        expect(result.current.state.thinking).toBeNull();
        expect(result.current.state.userMessage).toEqual(userMessage);
        onEvent({ type: ChatStreamEventType.DONE, data: assistantMessage });
      },
    );

    await act(async () => {
      await result.current.send("Recommend a thriller");
    });

    expect(invalidateQueries).toHaveBeenCalledWith({
      queryKey: [QueryKey.CHAT_HISTORY],
    });
    expect(result.current.state.isStreaming).toBe(false);
    expect(result.current.state.text).toBe("");
  });

  it("restores the input when the error event has no saved message", async () => {
    mockStream([
      {
        type: ChatStreamEventType.ERROR,
        data: { message: "AI failed", chatMessage: null },
      },
    ]);
    const onFailed = vi.fn();
    const { result } = renderHook(() => useChatStream());

    await act(async () => {
      await result.current.send("Hello", { onFailed });
    });

    expect(toast).toHaveBeenCalledWith(
      expect.objectContaining({ title: "AI failed" }),
    );
    expect(onFailed).toHaveBeenCalled();
    expect(invalidateQueries).not.toHaveBeenCalled();
  });

  it("refreshes history when the error message is saved", async () => {
    mockStream([
      { type: ChatStreamEventType.USER_MESSAGE, data: userMessage },
      {
        type: ChatStreamEventType.ERROR,
        data: {
          message: "AI failed",
          chatMessage: { ...assistantMessage, isError: true },
        },
      },
    ]);
    const onFailed = vi.fn();
    const { result } = renderHook(() => useChatStream());

    await act(async () => {
      await result.current.send("Hello", { onFailed });
    });

    expect(onFailed).not.toHaveBeenCalled();
    expect(invalidateQueries).toHaveBeenCalled();
  });

  it("shows a rate limit message for 429 responses", async () => {
    vi.mocked(chatService.streamMessage).mockRejectedValue(
      new HttpException({ status: 429 } as Response, {
        message: "ThrottlerException: Too Many Requests",
      }),
    );
    const onFailed = vi.fn();
    const { result } = renderHook(() => useChatStream());

    await act(async () => {
      await result.current.send("Hello", { onFailed });
    });

    expect(toast).toHaveBeenCalledWith(
      expect.objectContaining({ title: "AI_CHAT_TOO_MANY_REQUESTS" }),
    );
    expect(onFailed).toHaveBeenCalled();
    expect(result.current.state.userMessage).toBeNull();
  });
});
