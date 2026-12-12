"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING = "Hiii! I'm AxelTech's assistant. How can I help you today?";
const SUGGESTIONS = ["What do you do?", "How does it work?", "I want a quote"];

// Removes markdown and turns page paths into quoted names
function clean(text: string) {
  return text
    .replace(/\*{0,2}["“]?\/book-a-meeting["”]?\*{0,2}/gi, '"Book a meeting"')
    .replace(/\*{0,2}["“]?\/contact-us["”]?\*{0,2}/gi, '"Contact us"')
    .replace(/\*\*|__|\*|`/g, "");
}

function RobotFace({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <path d="M24 9V4" stroke="#F2B544" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="3.5" r="2.5" fill="#F2B544" />
      <rect x="7" y="9" width="34" height="30" rx="11" fill="#F8FAFB" />
      <rect x="12" y="15" width="24" height="18" rx="7" fill="#172A39" />
      <ellipse cx="19" cy="23" rx="2.6" ry="3.4" fill="#FFE7A8" />
      <ellipse cx="29" cy="23" rx="2.6" ry="3.4" fill="#FFE7A8" />
      <path d="M20 29q4 3 8 0" stroke="#F2B544" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;

    const history: Msg[] = [...messages, { role: "user", content }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });

      if (!res.ok || !res.body) throw new Error("Request failed");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        reply += decoder.decode(value, { stream: true });
        const snapshot = reply;

        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = { role: "assistant", content: snapshot };
          return next;
        });
      }
    } catch {
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = {
          role: "assistant",
          content: "Sorry, I couldn't connect. Please try again, or book a meeting instead.",
        };
        return next;
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <style>{`
        @keyframes chatPop {
          from { opacity: 0; transform: translateY(12px) scale(.97); }
          to { opacity: 1; transform: none; }
        }
        @keyframes chatDot {
          0%, 80%, 100% { opacity: .25; transform: translateY(0); }
          40% { opacity: 1; transform: translateY(-3px); }
        }
        @keyframes chatPing {
          0% { transform: scale(1); opacity: .7; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        .chat-panel { animation: chatPop .3s cubic-bezier(.22,1,.36,1); }
        .chat-dot { animation: chatDot 1.2s ease-in-out infinite; }
        .chat-ping { animation: chatPing 2s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .chat-panel, .chat-dot, .chat-ping { animation: none !important; }
        }
      `}</style>

      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        {open && (
          <div
            role="dialog"
            aria-label="Chat with AxelTech assistant"
            className="chat-panel flex h-[min(540px,calc(100svh-6.5rem))] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-[#1F2F40]/10 bg-white shadow-[0_20px_50px_rgba(31,47,64,.22)]"
          >
            {/* Header */}
            <div className="flex items-center gap-3 bg-[#1F2C3C] px-4 py-3 text-white">
              <span className="flex size-9 items-center justify-center rounded-full bg-white/10">
                <RobotFace className="size-6" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold leading-tight">AxelTech Assistant</p>
                <p className="flex items-center gap-1.5 text-[11px] text-white/70">
                  <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  Online now
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex size-8 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#F2B544]"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-[#F8FAFB] px-4 py-4" aria-live="polite">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-sm leading-6 text-[#1F2F40] shadow-sm">
                {GREETING}
              </div>

              {messages.length === 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-[#C26445]/40 bg-white px-3 py-1.5 text-xs font-semibold text-[#C26445] transition hover:bg-[#C26445] hover:text-white focus-visible:outline-2 focus-visible:outline-[#F2B544]"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {messages.map((m, i) => {
                const isUser = m.role === "user";
                const typing = !isUser && !m.content && loading;
                return (
                  <div key={i} className={isUser ? "flex justify-end" : "flex justify-start"}>
                    <div
                      className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-6 shadow-sm ${
                        isUser
                          ? "rounded-tr-sm bg-[#C26445] text-white"
                          : "rounded-tl-sm bg-white text-[#1F2F40]"
                      }`}
                    >
                      {typing ? (
                        <span className="flex items-center gap-1 py-1" aria-label="Typing">
                          <span className="chat-dot size-1.5 rounded-full bg-[#455A65]" />
                          <span className="chat-dot size-1.5 rounded-full bg-[#455A65]" style={{ animationDelay: ".15s" }} />
                          <span className="chat-dot size-1.5 rounded-full bg-[#455A65]" style={{ animationDelay: ".3s" }} />
                        </span>
                      ) : isUser ? (
                        m.content
                      ) : (
                        clean(m.content)
                      )}
                    </div>
                  </div>
                );
              })}

              <div ref={endRef} />
            </div>

            {/* Input */}
            <div className="border-t border-[#1F2F40]/10 bg-white p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={500}
                  placeholder="Type your message..."
                  aria-label="Type your message"
                  className="min-h-10 flex-1 rounded-full border border-[#1F2F40]/15 bg-[#F8FAFB] px-4 text-sm text-[#1F2F40] outline-none placeholder:text-[#455A65]/60 focus:border-[#C26445]"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#C26445] text-white transition hover:bg-[#9A4A31] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
                >
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </form>
              <Link
                href="/book-a-meeting"
                className="mt-2 block text-center text-[11px] font-semibold text-[#455A65] underline-offset-2 hover:text-[#C26445] hover:underline"
              >
                Prefer to talk? Book a meeting
              </Link>
            </div>
          </div>
        )}

        {/* Launcher */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close chat" : "Let's talk: open chat"}
          aria-expanded={open}
          className={`relative flex h-14 items-center justify-center rounded-full bg-[#1F2C3C] shadow-[0_10px_30px_rgba(31,47,64,.35)] ring-2 ring-[#F2B544] transition duration-200 hover:-translate-y-0.5 hover:bg-[#2B424F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
            open ? "w-14" : "gap-2.5 pl-3 pr-5"
          }`}
        >
          {open ? (
            <svg viewBox="0 0 24 24" className="size-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          ) : (
            <>
              <span className="relative flex size-9 items-center justify-center">
                <span className="chat-ping absolute inset-1 rounded-full bg-[#F2B544]/40" aria-hidden="true" />
                <RobotFace className="relative size-9" />
              </span>
              <span className="text-sm font-semibold text-white">Let&apos;s talk</span>
            </>
          )}
        </button>
      </div>
    </>
  );
}