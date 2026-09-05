"use client";

import React, { memo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ExternalLink } from "lucide-react";
import { CodeBlock } from "./CodeBlock";

interface MarkdownContentProps {
  content: string;
}

export const MarkdownContent = memo(function MarkdownContent({
  content,
}: MarkdownContentProps) {
  return (
    <div className="prose-chat text-foreground break-words [overflow-wrap:anywhere] max-w-full min-w-0">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          p: ({ children }) => (
            <p className="mb-2.5 last:mb-0 leading-relaxed text-[13.5px] break-words [overflow-wrap:anywhere]">
              {children}
            </p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-foreground">
              {children}
            </strong>
          ),
          em: ({ children }) => <em className="italic">{children}</em>,
          h1: ({ children }) => (
            <h1 className="mt-3 mb-1.5 text-base font-bold font-display text-foreground break-words">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-2.5 mb-1 text-[15px] font-bold font-display text-foreground break-words">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-2 mb-1 text-sm font-semibold font-display text-foreground break-words">
              {children}
            </h3>
          ),
          ul: ({ children }) => (
            <ul className="my-2 ml-4 list-disc space-y-1 text-[13.5px] marker:text-primary break-words [overflow-wrap:anywhere]">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="my-2 ml-4 list-decimal space-y-1 text-[13.5px] marker:text-primary break-words [overflow-wrap:anywhere]">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="leading-relaxed pl-0.5 break-words [overflow-wrap:anywhere]">{children}</li>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-2.5 border-l-2 border-primary/70 pl-3 italic text-muted text-[13px] bg-muted/5 py-1 rounded-r break-words [overflow-wrap:anywhere]">
              {children}
            </blockquote>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline underline-offset-2 transition-colors break-all [overflow-wrap:anywhere]"
            >
              <span className="break-all">{children}</span>
              <ExternalLink className="h-3 w-3 inline-block opacity-75 shrink-0" />
            </a>
          ),
          hr: () => <hr className="my-3 border-border" />,
          table: ({ children }) => (
            <div className="my-2.5 max-w-full overflow-x-auto rounded-lg border border-border">
              <table className="min-w-full divide-y divide-border text-left text-xs">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="bg-card px-3 py-1.5 font-semibold text-foreground">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="px-3 py-1.5 border-t border-border/50 text-[13px] break-words">
              {children}
            </td>
          ),
          code(props) {
            const { className, children } = props;
            const match = /language-(\w+)/.exec(className || "");
            const textContent = String(children).replace(/\n$/, "");
            const isMultiLine = textContent.includes("\n");

            if (match || isMultiLine) {
              return (
                <div className="max-w-full overflow-hidden">
                  <CodeBlock
                    language={match ? match[1] : "text"}
                    value={textContent}
                  />
                </div>
              );
            }

            return (
              <code className="rounded bg-muted/15 px-1.5 py-0.5 font-mono text-[12px] text-primary font-medium break-all">
                {children}
              </code>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
});
