"use client";

import React, { useState, useRef, useEffect, useCallback, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  X,
  Send,
  Sparkles,
  Trash2,
  Minimize2,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import dynamic from "next/dynamic";

// The markdown renderer (react-markdown + remark) only loads once the chat is opened.
const MarkdownContent = dynamic(() => import("./MarkdownContent").then((m) => m.MarkdownContent));

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

const SUGGESTED_QUESTIONS = [
  "What is Naveen's core tech stack?",
  "What has Naveen built with LLMs and RAG?",
  "Tell me about the Career Services platform",
  "What did Naveen do at Soft Suave Technologies?",
  "Where can I view Naveen's resume?",
  "Is Naveen currently open to work?",
];

export function PortfolioBuddy() {
  const baseId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-msg",
      role: "assistant",
      content:
        "Hello! I'm **Portfolio Buddy**, Naveen's official AI assistant.\n\nHow can I help you today?",
      timestamp: formatTime(new Date()),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  // Close chat assistant when clicking outside or pressing Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (
        modalRef.current &&
        !modalRef.current.contains(target) &&
        toggleButtonRef.current &&
        !toggleButtonRef.current.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Show friendly tooltip after a short delay on initial visit
  useEffect(() => {
    const hasSeenTooltip = sessionStorage.getItem("portfolio_buddy_tooltip_dismissed");
    if (!hasSeenTooltip) {
      const timer = setTimeout(() => setShowTooltip(true), 2200);
      return () => clearTimeout(timer);
    }
  }, []);

  const dismissTooltip = () => {
    setShowTooltip(false);
    sessionStorage.setItem("portfolio_buddy_tooltip_dismissed", "true");
  };

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      // Focus input on desktop
      if (window.innerWidth >= 640) {
        setTimeout(() => inputRef.current?.focus(), 250);
      }
    }
  }, [isOpen, messages, scrollToBottom]);

  function handleToggle() {
    if (!isOpen) {
      dismissTooltip();
    }
    setIsOpen((prev) => !prev);
  }

  const handleSendMessage = async (textToSend?: string) => {
    const question = (textToSend || input).trim();
    if (!question || isLoading) return;

    setInput("");
    const userMsgId = `user-${baseId}-${messages.length}`;
    const assistantMsgId = `assistant-${baseId}-${messages.length + 1}`;
    const currentTime = formatTime(new Date());

    const userMsg: Message = {
      id: userMsgId,
      role: "user",
      content: question,
      timestamp: currentTime,
    };

    const initialAssistantMsg: Message = {
      id: assistantMsgId,
      role: "assistant",
      content: "",
      timestamp: currentTime,
    };

    setMessages((prev) => [...prev, userMsg, initialAssistantMsg]);
    setIsLoading(true);

    try {
      const historyPayload = messages
        .filter((m) => m.id !== "welcome-msg")
        .slice(-6)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: question,
          history: historyPayload,
        }),
      });

      if (!res.ok || !res.body) {
        throw new Error("Failed to receive stream response");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let isStreamDone = false;

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done || isStreamDone) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed.startsWith("data:")) {
              const dataStr = trimmed.slice(5).trim();
              if (!dataStr) continue;

              if (dataStr === "[DONE]") {
                isStreamDone = true;
                break;
              }

              try {
                const parsed = JSON.parse(dataStr);
                if (parsed.text) {
                  const chunkText: string = parsed.text;
                  setMessages((prev) =>
                    prev.map((msg) =>
                      msg.id === assistantMsgId
                        ? { ...msg, content: msg.content + chunkText }
                        : msg
                    )
                  );
                }
              } catch {
                // Ignore partial JSON
              }
            }
          }

          if (isStreamDone) break;
        }
      } finally {
        reader.releaseLock();
      }
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMsgId && !msg.content
            ? {
                ...msg,
                content:
                  "I apologize, but I encountered a temporary connection issue. Please feel free to ask again or reach out directly to Naveen at [naveen.sivakumar@example.com](mailto:naveen.sivakumar@example.com).",
              }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
      if (typeof window !== "undefined" && window.innerWidth >= 640) {
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleClearHistory = () => {
    setMessages([
      {
        id: "welcome-msg",
        role: "assistant",
        content:
          "Conversation cleared. How else may I assist you with Naveen's portfolio or experience?",
        timestamp: formatTime(new Date()),
      },
    ]);
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs sm:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Floating Action Trigger Button + Tooltip */}
      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end pointer-events-auto">
        {/* Tooltip callout */}
        <AnimatePresence>
          {!isOpen && showTooltip && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.95 }}
              className="mb-3 mr-1 relative flex items-center gap-2 rounded-xl bg-card border border-border px-3.5 py-2 shadow-xl text-foreground text-xs font-medium backdrop-blur-md max-w-[260px]"
            >
              <Sparkles className="h-4 w-4 text-primary shrink-0 animate-pulse" />
              <span>Ask Portfolio Buddy about Naveen&apos;s experience!</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  dismissTooltip();
                }}
                className="ml-1 text-muted hover:text-foreground p-0.5"
                aria-label="Dismiss greeting"
              >
                <X className="h-3.5 w-3.5" />
              </button>
              {/* Arrow */}
              <div className="absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 border-r border-b border-border bg-card" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Floating Launcher Button */}
        <motion.button
          ref={toggleButtonRef}
          onClick={handleToggle}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`relative flex items-center justify-center rounded-full p-4 shadow-xl transition-all duration-300 focus:outline-hidden focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
            isOpen
              ? "bg-card text-foreground border border-border shadow-md"
              : "bg-primary text-background shadow-primary/30 hover:shadow-primary/40 shadow-2xl"
          }`}
          aria-label={isOpen ? "Close Portfolio Assistant" : "Open Portfolio Assistant"}
        >
          {isOpen ? (
            <ChevronDown className="h-6 w-6" />
          ) : (
            <>
              <Bot className="h-6 w-6" />
              {/* Pulsing online badge */}
              <span className="absolute top-1 right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-background" />
              </span>
            </>
          )}
        </motion.button>
      </div>

      {/* Floating / Mobile Responsive Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop overlay for mobile to click outside */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-background/50 backdrop-blur-xs z-40 sm:hidden"
              aria-hidden="true"
            />

            <motion.div
              ref={modalRef}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="fixed inset-x-3 bottom-0 top-12 sm:inset-x-auto sm:top-auto sm:bottom-22 sm:right-6 z-50 flex flex-col w-auto sm:w-[410px] h-auto sm:h-[600px] sm:max-h-[82vh] rounded-t-2xl sm:rounded-2xl border border-border bg-card/95 shadow-2xl backdrop-blur-xl overflow-hidden"
            >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary border border-primary/20">
                  <Bot className="h-5 w-5" />
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-card" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display text-sm font-bold tracking-tight text-foreground">
                      Portfolio Buddy
                    </h3>
                    <span className="rounded-full bg-primary/10 px-1.5 py-0.2 text-[10px] font-semibold text-primary">
                      AI
                    </span>
                  </div>
                  <p className="text-[11px] text-muted flex items-center gap-1">
                    Official Portfolio Assistant
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1">
                <button
                  onClick={handleClearHistory}
                  title="Clear conversation"
                  className="rounded-lg p-1.5 text-muted hover:bg-background hover:text-foreground transition-colors"
                  aria-label="Clear chat history"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="Minimize chat"
                  className="rounded-lg p-1.5 text-muted hover:bg-background hover:text-foreground transition-colors"
                  aria-label="Minimize chat"
                >
                  <Minimize2 className="h-4 w-4 hidden sm:block" />
                  <X className="h-5 w-5 sm:hidden" />
                </button>
              </div>
            </div>

            {/* Conversation Messages Container */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 py-3 space-y-4 overscroll-contain">
              {messages.map((message) => {
                const isUser = message.role === "user";
                return (
                  <div
                    key={message.id}
                    className={`flex flex-col ${
                      isUser ? "items-end" : "items-start"
                    }`}
                  >
                    <div className="flex items-start gap-2 max-w-[92%] min-w-0">
                      {!isUser && (
                        <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
                          <Bot className="h-4 w-4" />
                        </div>
                      )}

                      <div
                        className={`rounded-2xl px-3.5 py-2.5 text-sm transition-colors min-w-0 break-words [overflow-wrap:anywhere] ${
                          isUser
                            ? "bg-primary text-background font-medium rounded-tr-xs shadow-sm"
                            : "bg-background/80 border border-border/80 text-foreground rounded-tl-xs shadow-xs"
                        }`}
                      >
                        {isUser ? (
                          <p className="whitespace-pre-wrap leading-relaxed text-[13.5px] break-words [overflow-wrap:anywhere]">
                            {message.content}
                          </p>
                        ) : message.content ? (
                          <div className="min-w-0 max-w-full overflow-hidden break-words">
                            <MarkdownContent content={message.content} />
                          </div>
                        ) : (
                          /* Loading dots while streaming starts */
                          <div className="flex items-center gap-1 py-1 px-1">
                            <span className="h-2 w-2 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
                            <span className="h-2 w-2 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
                            <span className="h-2 w-2 rounded-full bg-primary animate-bounce" />
                          </div>
                        )}
                      </div>
                    </div>

                    <span className="mt-1 px-2 text-[10px] text-muted">
                      {message.timestamp}
                    </span>
                  </div>
                );
              })}

              {/* Initial Suggested Questions (Empty or 1 message) */}
              {messages.length <= 2 && !isLoading && (
                <div className="pt-2">
                  <p className="text-[11px] font-medium text-muted uppercase tracking-wider mb-2">
                    Suggested Questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        onClick={() => handleSendMessage(q)}
                        className="flex items-center gap-1 rounded-lg border border-border bg-background/80 px-2.5 py-1.5 text-xs text-foreground/90 transition-colors hover:border-primary hover:text-primary hover:bg-card text-left"
                      >
                        <span>{q}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-60 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Contextual Follow-up Chips for Subsequent Questions */}
              {messages.length > 2 && !isLoading && (
                <div className="pt-2 pb-1">
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: "🚀 Tech Stack", q: "What is Naveen's core tech stack?" },
                      { label: "📁 Projects", q: "What projects has Naveen worked on?" },
                      { label: "💼 Soft Suave", q: "What did Naveen do at Soft Suave Technologies?" },
                      { label: "📄 Resume", q: "Where can I view Naveen's resume?" },
                      { label: "📬 Contact Info", q: "How can I contact Naveen for opportunities?" },
                    ].map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleSendMessage(item.q)}
                        className="rounded-full border border-border/80 bg-background/80 px-2.5 py-1 text-[11.5px] font-medium text-foreground/80 hover:border-primary hover:text-primary hover:bg-card transition-colors shadow-2xs"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input & Footer */}
            <div className="border-t border-border bg-card p-3 shrink-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="relative flex items-center gap-2"
              >
                <div className="relative flex-1 flex items-center rounded-xl border border-border bg-background px-3 py-1.5 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about Naveen's skills, projects..."
                    maxLength={500}
                    disabled={isLoading}
                    className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-hidden disabled:opacity-60"
                    aria-label="Ask Portfolio Buddy a question"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-background font-semibold transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed shadow-xs"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-2 flex items-center justify-center text-[10px] text-muted">
                <span>Verified Portfolio Assistant</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
      </AnimatePresence>
    </>
  );
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
