import { beforeEach, describe, expect, it, type Mock, vi } from "vitest";

import { MessageAuthor } from "@/const";
import type { ChatMessageValidationSchema } from "@/pages/ai-chat";
import {
  type ChatHistoryQuery,
  type ChatMessageResponse,
  type ChatStreamEvent,
  ChatStreamEventType,
  type PaginatedResponse,
} from "@/types";

import { httpService } from "../http/http.service";
import { ChatService } from "./chat.service";

vi.mock("../http/http.service", () => ({
  httpService: {
    stream: vi.fn(),
    get: vi.fn(),
    delete: vi.fn(),
  },
}));

describe("ChatService", () => {
  let chatService: ChatService;

  beforeEach(() => {
    vi.clearAllMocks();
    chatService = new ChatService();
  });

  describe("streamMessage", () => {
    it("should stream message events to onEvent", async () => {
      const messageData: ChatMessageValidationSchema = {
        message: "Hello, how are you?",
      };
      const event: ChatStreamEvent = {
        type: ChatStreamEventType.DELTA,
        data: { text: "Hello" },
      };
      (httpService.stream as Mock).mockImplementation(
        async (_url, _body, options) => options.onEvent(event),
      );
      const onEvent = vi.fn();

      await chatService.streamMessage(messageData, { onEvent });

      expect(httpService.stream).toHaveBeenCalledWith(
        "/chat/message",
        messageData,
        expect.objectContaining({ onEvent: expect.any(Function) }),
      );
      expect(onEvent).toHaveBeenCalledWith(event);
    });

    it("should throw error when request fails", async () => {
      (httpService.stream as Mock).mockRejectedValue(
        new Error("Network error"),
      );

      await expect(
        chatService.streamMessage({ message: "Test" }, { onEvent: vi.fn() }),
      ).rejects.toThrow("Network error");
    });
  });

  describe("getHistory", () => {
    it("should fetch chat history with query parameters", async () => {
      const query: ChatHistoryQuery = {
        page: 1,
        limit: 20,
      };

      const mockResponse: PaginatedResponse<ChatMessageResponse> = {
        results: [
          {
            id: "msg-1",
            text: "First message",
            author: MessageAuthor.USER,
            mediaItems: null,
            createdAt: new Date().toISOString(),
          },
          {
            id: "msg-2",
            text: "Second message",
            author: MessageAuthor.ASSISTANT,
            mediaItems: null,
            createdAt: new Date().toISOString(),
          },
        ],
        totalResults: 2,
        page: 1,
        totalPages: 1,
      };

      (httpService.get as Mock).mockResolvedValue(mockResponse);

      const result = await chatService.getHistory(query);

      expect(httpService.get).toHaveBeenCalledTimes(1);
      expect(httpService.get).toHaveBeenCalledWith("/chat/history", query);
      expect(result).toEqual(mockResponse);
      expect(result.results).toHaveLength(2);
    });

    it("should fetch history without parameters (empty query)", async () => {
      const query: ChatHistoryQuery = {};

      const mockResponse: PaginatedResponse<ChatMessageResponse> = {
        results: [],
        totalResults: 0,
        page: 1,
        totalPages: 0,
      };

      (httpService.get as Mock).mockResolvedValue(mockResponse);

      const result = await chatService.getHistory(query);

      expect(httpService.get).toHaveBeenCalledWith("/chat/history", query);
      expect(result.results).toHaveLength(0);
    });

    it("should throw error when fetching history fails", async () => {
      const query: ChatHistoryQuery = { page: 1, limit: 10 };
      const mockError = new Error("Failed to fetch history");
      (httpService.get as Mock).mockRejectedValue(mockError);

      await expect(chatService.getHistory(query)).rejects.toThrow(
        "Failed to fetch history",
      );
    });
  });

  describe("clear", () => {
    it("should clear chat history", async () => {
      (httpService.delete as Mock).mockResolvedValue(undefined);

      const result = await chatService.clear();

      expect(httpService.delete).toHaveBeenCalledTimes(1);
      expect(httpService.delete).toHaveBeenCalledWith("/chat/clear");
      expect(result).toBeUndefined();
    });

    it("should throw error when clearing fails", async () => {
      const mockError = new Error("Failed to clear chat");
      (httpService.delete as Mock).mockRejectedValue(mockError);

      await expect(chatService.clear()).rejects.toThrow("Failed to clear chat");
      expect(httpService.delete).toHaveBeenCalledTimes(1);
    });
  });
});
