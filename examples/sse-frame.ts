interface SseFrame { event?: string; data: string; }

export function parseSseFrame(block: string): SseFrame | null {
  const frame: SseFrame = { data: "" };
  for (const line of block.split(/\r?\n/)) {
    if (!line || line.startsWith(":")) continue;
    const separator = line.indexOf(":");
    const field = separator < 0 ? line : line.slice(0, separator);
    const value = separator < 0 ? "" : line.slice(separator + 1).replace(/^ /, "");
    if (field === "event") frame.event = value;
    if (field === "data") frame.data += frame.data ? `\n${value}` : value;
  }
  return frame.data || frame.event ? frame : null;
}
