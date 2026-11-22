import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";

import { HttpStatus, MessageAuthor, QueryKey, TranslationKey } from "@/const";
import { chatService } from "@/services";
import {
  type ChatMessageResponse,
  ChatStreamEventType,
  HttpException,
  type ShortMedia,
} from "@/types";

import { toast } from "../use-toast/useToast";
import { useTranslation } from "../use-translation/useTranslation";

export const OPTIMISTIC_MESSAGE_ID = "__optimistic__";

export interface ChatStreamState {
  userMessage: ChatMessageResponse | null;
  thinking: string | null;
  mediaItems: ShortMedia[] | null;
  text: string;
  isStreaming: boolean;
}

interface StreamProgress {
  isUserMessageSaved: boolean;
  unsavedErrorMessage: string | null;
}

interface SendOptions {
  onFailed?: () => void;
}

const INITIAL_STATE: ChatStreamState = {
  userMessage: null,
  thinking: null,
  mediaItems: null,
  text: "",
  isStreaming: false,
};

/** Streams a chat reply into local state and refreshes the chat history once the reply is saved. */
export const useChatStream = () => {
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const [state, setState] = useState<ChatStreamState>(INITIAL_STATE);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortControllerRef.current?.abort(), []);

  const showError = useCallback(
    (error: unknown) => {
      if (
        error instanceof HttpException &&
        error.response.status === HttpStatus.TOO_MANY_REQUESTS
      ) {
        toast({
          variant: "destructive",
          title: t(TranslationKey.AI_CHAT_TOO_MANY_REQUESTS),
        });
        return;
      }

      toast({
        variant: "destructive",
        title:
          error instanceof HttpException && error.body?.message
            ? error.body.message
            : t(TranslationKey.COMMON_UNKNOWN_ERROR),
      });
    },
    [t],
  );

  const send = useCallback(
    async (message: string, { onFailed }: SendOptions = {}) => {
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const progress: StreamProgress = {
        isUserMessageSaved: false,
        unsavedErrorMessage: null,
      };

      setState({
        ...INITIAL_STATE,
        isStreaming: true,
        userMessage: {
          id: OPTIMISTIC_MESSAGE_ID,
          text: message,
          author: MessageAuthor.USER,
          mediaItems: null,
          createdAt: new Date().toISOString(),
        },
      });

      try {
        await chatService.streamMessage(
          { message },
          {
            signal: controller.signal,
            onEvent: (event) => {
              switch (event.type) {
                case ChatStreamEventType.USER_MESSAGE:
                  progress.isUserMessageSaved = true;
                  setState((prev) => ({ ...prev, userMessage: event.data }));
                  break;
                case ChatStreamEventType.THINKING:
                  setState((prev) => ({ ...prev, thinking: event.data.text }));
                  break;
                case ChatStreamEventType.MEDIA:
                  setState((prev) => ({
                    ...prev,
                    mediaItems: event.data.items,
                  }));
                  break;
                case ChatStreamEventType.DELTA:
                  setState((prev) => ({
                    ...prev,
                    thinking: null,
                    text: prev.text + event.data.text,
                  }));
                  break;
                case ChatStreamEventType.ERROR:
                  if (!event.data.chatMessage) {
                    progress.unsavedErrorMessage = event.data.message;
                  }
                  break;
              }
            },
          },
        );
      } catch (error) {
        if (controller.signal.aborted) return;
        showError(error);
        if (!progress.isUserMessageSaved) {
          onFailed?.();
          setState(INITIAL_STATE);
          return;
        }
      }

      if (controller.signal.aborted) return;

      if (progress.unsavedErrorMessage !== null) {
        toast({ variant: "destructive", title: progress.unsavedErrorMessage });
        if (!progress.isUserMessageSaved) {
          onFailed?.();
          setState(INITIAL_STATE);
          return;
        }
      }

      await queryClient.invalidateQueries({
        queryKey: [QueryKey.CHAT_HISTORY],
      });
      setState(INITIAL_STATE);
    },
    [queryClient, showError],
  );

  return { state, send };
};
