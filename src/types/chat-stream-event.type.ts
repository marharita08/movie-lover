import type { ChatMessageResponse } from "./chat-message-response.type";
import type { ShortMedia } from "./short-media.type";

export const ChatStreamEventType = {
  USER_MESSAGE: "user_message",
  THINKING: "thinking",
  MEDIA: "media",
  DELTA: "delta",
  DONE: "done",
  ERROR: "error",
} as const;

export type ChatStreamEvent =
  | { type: typeof ChatStreamEventType.USER_MESSAGE; data: ChatMessageResponse }
  | { type: typeof ChatStreamEventType.THINKING; data: { text: string } }
  | { type: typeof ChatStreamEventType.MEDIA; data: { items: ShortMedia[] } }
  | { type: typeof ChatStreamEventType.DELTA; data: { text: string } }
  | { type: typeof ChatStreamEventType.DONE; data: ChatMessageResponse }
  | {
      type: typeof ChatStreamEventType.ERROR;
      data: { message: string; chatMessage: ChatMessageResponse | null };
    };
