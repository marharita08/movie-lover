export interface ServerSentEvent {
  type: string;
  data: unknown;
}

const BLOCK_SEPARATOR = /\r?\n\r?\n/;
const DEFAULT_EVENT_TYPE = "message";

/** Parses one event block into an event with JSON data, or null if the block has no data lines. */
const parseEventBlock = (block: string): ServerSentEvent | null => {
  let type = DEFAULT_EVENT_TYPE;
  const dataLines: string[] = [];

  for (const line of block.split(/\r?\n/)) {
    if (!line || line.startsWith(":")) continue;

    const separatorIndex = line.indexOf(":");
    const field = separatorIndex === -1 ? line : line.slice(0, separatorIndex);
    const rawValue =
      separatorIndex === -1 ? "" : line.slice(separatorIndex + 1);
    const value = rawValue.startsWith(" ") ? rawValue.slice(1) : rawValue;

    if (field === "event") {
      type = value;
    } else if (field === "data") {
      dataLines.push(value);
    }
  }

  if (dataLines.length === 0) return null;

  return { type, data: JSON.parse(dataLines.join("\n")) };
};

/** Reads a `text/event-stream` body and calls `onEvent` for every complete event. */
export const readEventStream = async (
  body: ReadableStream<Uint8Array>,
  onEvent: (event: ServerSentEvent) => void,
): Promise<void> => {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  for (;;) {
    const { done, value } = await reader.read();
    buffer += decoder.decode(value, { stream: !done });

    let match = BLOCK_SEPARATOR.exec(buffer);
    while (match) {
      const event = parseEventBlock(buffer.slice(0, match.index));
      buffer = buffer.slice(match.index + match[0].length);
      if (event) onEvent(event);
      match = BLOCK_SEPARATOR.exec(buffer);
    }

    if (done) break;
  }

  const lastEvent = parseEventBlock(buffer);
  if (lastEvent) onEvent(lastEvent);
};
