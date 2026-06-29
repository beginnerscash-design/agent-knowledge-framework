import DOMPurify from "dompurify";
import { marked } from "marked";
import { useMemo } from "react";

marked.setOptions({
  gfm: true,
  breaks: false,
});

export function MarkdownView({ content }) {
  const html = useMemo(
    () => DOMPurify.sanitize(marked.parse(content ?? "")),
    [content],
  );

  return (
    <div
      className="markdown-content"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
