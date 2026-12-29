const BOLD_TITLE = /^\s*\*\*(.+?)\*\*/;
const MARKDOWN_SYMBOLS = /[*_`#>]/g;

/** Returns the bold leading title of a model thought, or its first line without markdown symbols. */
export const getThoughtTitle = (thought: string): string => {
  const boldTitle = BOLD_TITLE.exec(thought);
  if (boldTitle) {
    return boldTitle[1].trim();
  }
  const firstLine = thought.trim().split("\n")[0] ?? "";
  return firstLine.replace(MARKDOWN_SYMBOLS, "").trim();
};
