import { Bot } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { useLocation } from "react-router-dom";

import { Loading, LoadingBubbles, MediaList } from "@/components";
import { MessageAuthor, TranslationKey } from "@/const";
import { type ChatStreamState, useChatHistory, useTranslation } from "@/hooks";
import { type ChatMessageResponse } from "@/types";

import { MessageItem } from "../message-item/MessageItem";

const STREAMING_MESSAGE_ID = "__streaming__";

interface MessageListProps {
  stream: ChatStreamState;
}

export const MessageList = ({ stream }: MessageListProps) => {
  const { t } = useTranslation();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const lastMessageIdRef = useRef<string | null>(null);
  const isInitialScrollDone = useRef(false);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useChatHistory({});

  const { ref: loadMoreRef } = useInView({
    onChange: (inView) => {
      if (inView && hasNextPage && !isFetchingNextPage) {
        const container = scrollContainerRef.current;
        if (!container) return;

        const scrollHeightBefore = container.scrollHeight;
        const scrollTopBefore = container.scrollTop;

        fetchNextPage().then(() => {
          requestAnimationFrame(() => {
            if (container) {
              const scrollHeightAfter = container.scrollHeight;
              container.scrollTop =
                scrollTopBefore + (scrollHeightAfter - scrollHeightBefore);
            }
          });
        });
      }
    },
  });

  const allMessages = useMemo(
    () => data?.pages.flatMap((page) => page.results).reverse() ?? [],
    [data],
  );

  const location = useLocation();
  const scrollKey = `scroll_${location.key}`;
  const isRestoredRef = useRef(false);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const handleScroll = () => {
      sessionStorage.setItem(scrollKey, String(el.scrollTop));
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [scrollKey]);

  useEffect(() => {
    if (isLoading || allMessages.length === 0 || isRestoredRef.current) return;

    const saved = sessionStorage.getItem(scrollKey);

    setTimeout(() => {
      if (saved) {
        scrollContainerRef.current?.scrollTo(0, parseInt(saved));
      } else {
        messagesEndRef.current?.scrollIntoView({ behavior: "instant" });
      }
      isRestoredRef.current = true;
      isInitialScrollDone.current = true;
      lastMessageIdRef.current = allMessages[allMessages.length - 1]?.id;
    }, 0);
  }, [isLoading, allMessages, scrollKey]);

  useEffect(() => {
    if (allMessages.length > 0 && isInitialScrollDone.current) {
      const lastMessage = allMessages[allMessages.length - 1];
      if (lastMessage && lastMessage.id !== lastMessageIdRef.current) {
        lastMessageIdRef.current = lastMessage.id;
        setTimeout(() => {
          messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 0);
      }
    }
  }, [allMessages]);

  const isStreamInHistory =
    !!stream.userMessage &&
    allMessages.some((message) => message.id === stream.userMessage?.id);
  const streamUserMessage = isStreamInHistory ? null : stream.userMessage;

  useEffect(() => {
    if (streamUserMessage && isInitialScrollDone.current) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 0);
    }
  }, [streamUserMessage, stream.text, stream.mediaItems, stream.thinking]);

  const streamingAssistantMessage: ChatMessageResponse | null =
    streamUserMessage && stream.text
      ? {
          id: STREAMING_MESSAGE_ID,
          text: stream.text,
          author: MessageAuthor.ASSISTANT,
          mediaItems: stream.mediaItems,
          createdAt: new Date().toISOString(),
        }
      : null;

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center overflow-hidden">
        <Loading />
      </div>
    );
  }

  if (allMessages.length === 0 && !streamUserMessage) {
    return (
      <div className="flex flex-1 items-center justify-center overflow-hidden">
        <p className="text-muted-foreground" data-testid="no-messages">
          {t(TranslationKey.AI_CHAT_NO_MESSAGES)}
        </p>
      </div>
    );
  }

  return (
    <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-4 py-6">
      {hasNextPage && (
        <div ref={loadMoreRef} className="mb-4 flex justify-center">
          {isFetchingNextPage && (
            <div className="flex items-center">
              <Loading />
            </div>
          )}
        </div>
      )}

      <div className="space-y-6">
        {allMessages.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))}

        {streamUserMessage && <MessageItem message={streamUserMessage} />}

        {streamingAssistantMessage && (
          <MessageItem message={streamingAssistantMessage} />
        )}

        {streamUserMessage && !streamingAssistantMessage && (
          <div className="flex justify-start gap-3">
            <div className="bg-primary text-primary-foreground flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
              <Bot className="h-5 w-5" />
            </div>
            <div className="w-[80%] max-w-[80%] space-y-3">
              <div className="flex items-center gap-3">
                <LoadingBubbles />
                {stream.thinking && (
                  <p
                    className="text-muted-foreground line-clamp-2 text-sm italic"
                    data-testid="chat-thinking"
                  >
                    {stream.thinking}
                  </p>
                )}
              </div>
              {stream.mediaItems && stream.mediaItems.length > 0 && (
                <MediaList
                  medias={stream.mediaItems}
                  storageKey={STREAMING_MESSAGE_ID}
                />
              )}
            </div>
          </div>
        )}
      </div>

      <div ref={messagesEndRef} />
    </div>
  );
};
