import type { ChatMessageValidationSchema } from "@/pages/ai-chat";
import type {
  ChatHistoryQuery,
  ChatMessageResponse,
  ChatStreamEvent,
  PaginatedResponse,
} from "@/types";

import { httpService } from "../http/http.service";

interface StreamMessageOptions {
  onEvent: (event: ChatStreamEvent) => void;
  signal?: AbortSignal;
}

export class ChatService {
  /** Sends a chat message and passes every reply event to `options.onEvent` until the stream ends. */
  async streamMessage(
    data: ChatMessageValidationSchema,
    { onEvent, signal }: StreamMessageOptions,
  ): Promise<void> {
    return httpService.stream("/chat/message", data, {
      onEvent: (event) => onEvent(event as ChatStreamEvent),
      signal,
    });
  }

  async getHistory(
    query: ChatHistoryQuery,
  ): Promise<PaginatedResponse<ChatMessageResponse>> {
    return httpService.get<PaginatedResponse<ChatMessageResponse>>(
      "/chat/history",
      query,
    );
  }

  async clear(): Promise<void> {
    return httpService.delete("/chat/clear");
  }
}

export const chatService = new ChatService();
