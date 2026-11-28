"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertTriangle, ArrowUp, MessageSquare, RotateCcw, X } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";
import { ASSISTANT_GREETING } from "@/config/assistant";
import { builtBy } from "@/config/site";

const GREETING = ASSISTANT_GREETING;
const MAX_CHARS = 1000;
const MAX_HISTORY = 20;

type Msg = { id: string; role: "user" | "assistant"; content: string };
type Problem = { kind: "not_configured" | "error"; message: string } | null;

const uid = () => Math.random().toString(36).slice(2, 10);

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ id: "greeting", role: "assistant", content: GREETING }]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [problem, setProblem] = useState<Problem>(null);
  const [inputError, setInputError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const reduce = useReducedMotion();

  // auto-scroll
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, pending, problem, reduce]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // allow other components to open the chat: window.dispatchEvent(new Event("nexora:open-chat"))
  useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener("nexora:open-chat", openChat);
    return () => window.removeEventListener("nexora:open-chat", openChat);
  }, []);

  useEffect(() => () => abortRef.current?.abort(), []);

  const send = useCallback(
    async (text: string, base: Msg[]) => {
      const userMsg: Msg = { id: uid(), role: "user", content: text };
      const history = [...base, userMsg];
      const assistantId = uid();
      setMessages([...history, { id: assistantId, role: "assistant", content: "" }]);
      setPending(true);
      setProblem(null);

      const payload = history.slice(-MAX_HISTORY).map((m) => ({
        role: m.role,
        content: m.content.slice(0, m.role === "user" ? MAX_CHARS : 2000),
      }));

      const ctrl = new AbortController();
      abortRef.current = ctrl;
      let received = "";

      const fail = (p: NonNullable<Problem>) => {
        setProblem(p);
        // drop the empty assistant bubble if nothing arrived
        setMessages((ms) => ms.filter((m) => !(m.id === assistantId && m.content === "")));
      };

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: payload }),
          signal: ctrl.signal,
        });

        if (!res.ok || !res.body) {
          const data = await res.json().catch(() => null);
          const code = data?.error?.code as string | undefined;
          const message = (data?.error?.message as string | undefined) ?? "Something went wrong. Please try again.";
          fail({ kind: code === "not_configured" || code === "model_unavailable" ? "not_configured" : "error", message });
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buf = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buf += decoder.decode(value, { stream: true });
          const lines = buf.split("\n");
          buf = lines.pop() ?? "";
          for (const line of lines) {
            if (!line.trim()) continue;
            const evt = JSON.parse(line) as { type: string; text?: string; message?: string };
            if (evt.type === "delta" && evt.text) {
              received += evt.text;
              const snapshot = received;
              setMessages((ms) => ms.map((m) => (m.id === assistantId ? { ...m, content: snapshot } : m)));
            } else if (evt.type === "error") {
              fail({ kind: "error", message: evt.message ?? "The reply was interrupted. Please try again." });
            }
          }
        }
        if (!received) fail({ kind: "error", message: "The assistant returned an empty reply. Please try again." });
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          fail({ kind: "error", message: "Network error. Check your connection and try again." });
        }
      } finally {
        setPending(false);
        abortRef.current = null;
      }
    },
    [],
  );

  const submit = () => {
    const text = input.trim();
    if (!text) {
      setInputError("Type a message first.");
      return;
    }
    if (text.length > MAX_CHARS) {
      setInputError(`Messages are limited to ${MAX_CHARS} characters.`);
      return;
    }
    if (pending) return;
    setInputError(null);
    setInput("");
    void send(text, messages);
  };

  const retry = () => {
    // resend the last user message
    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    if (!lastUser || pending) return;
    const idx = messages.lastIndexOf(lastUser);
    void send(lastUser.content, messages.slice(0, idx));
  };

  const reset = () => {
    abortRef.current?.abort();
    setMessages([{ id: "greeting", role: "assistant", content: GREETING }]);
    setProblem(null);
    setInput("");
    setInputError(null);
  };

  const userTurns = messages.filter((m) => m.role === "user").length;
  const atLimit = messages.length >= MAX_HISTORY * 2;

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            key="launcher"
            type="button"
            onClick={() => setOpen(true)}
            initial={reduce ? false : { opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.25, delay: reduce ? 0 : 0.6 }}
            className="fixed right-4 bottom-4 z-[60] flex h-14 items-center gap-2.5 rounded-full bg-[image:var(--nx-grad)] pr-5 pl-4 text-sm font-medium text-white shadow-[0_10px_40px_-8px_rgba(255,43,214,0.7)] transition-transform hover:scale-[1.03] sm:right-6 sm:bottom-6"
            aria-label="Open NEXORA AI Assistant"
          >
            <MessageSquare size={19} />
            <span className="max-sm:hidden">Ask NEXORA AI</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.section
            key="panel"
            role="dialog"
            aria-label="NEXORA AI Assistant"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="nx-neon-border fixed z-[60] flex flex-col overflow-hidden bg-[#060812]/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9),var(--nx-glow-frame)] backdrop-blur-xl max-sm:inset-0 sm:right-6 sm:bottom-6 sm:h-[min(640px,calc(100dvh-48px))] sm:w-[400px] sm:rounded-[18px]"
          >
            {/* header */}
            <header className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white/[0.04]">
                <LogoMark size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-[0.95rem] font-semibold leading-tight">NEXORA AI Assistant</p>
                <p className="text-[0.72rem] text-muted">Answers about AI for your business</p>
              </div>
              <button
                type="button"
                onClick={reset}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-white/[0.06] hover:text-text"
                aria-label="Start a new conversation"
                title="New conversation"
              >
                <RotateCcw size={15} />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-white/[0.06] hover:text-text"
                aria-label="Close assistant"
              >
                <X size={18} />
              </button>
            </header>

            {/* messages */}
            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.map((m) =>
                m.content === "" && m.role === "assistant" ? null : (
                  <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                    <p
                      className={`max-w-[85%] rounded-[14px] px-3.5 py-2.5 text-[0.9rem] leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "rounded-br-[4px] bg-[linear-gradient(135deg,rgba(47,107,255,0.9),rgba(122,61,255,0.85))] text-white"
                          : "rounded-bl-[4px] border border-line bg-white/[0.04] text-text"
                      }`}
                    >
                      {m.content}
                    </p>
                  </div>
                ),
              )}

              {pending && !messages[messages.length - 1]?.content && (
                <div className="flex justify-start" aria-label="Assistant is typing">
                  <span className="flex gap-1 rounded-[14px] rounded-bl-[4px] border border-line bg-white/[0.04] px-4 py-3.5">
                    {[0, 1, 2].map((i) => (
                      <i
                        key={i}
                        className="nx-pulse h-1.5 w-1.5 rounded-full bg-cyan"
                        style={{ animationDelay: `${i * 0.18}s` }}
                      />
                    ))}
                  </span>
                </div>
              )}

              {problem && (
                <div
                  role="alert"
                  className={`rounded-[12px] border px-3.5 py-3 text-[0.82rem] ${
                    problem.kind === "not_configured"
                      ? "border-warn/40 bg-warn/[0.07] text-[#ffe3a8]"
                      : "border-danger/40 bg-danger/[0.07] text-[#ffc6d1]"
                  }`}
                >
                  <p className="flex items-start gap-2">
                    <AlertTriangle size={15} className="mt-0.5 shrink-0" />
                    <span>{problem.message}</span>
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2 pl-6">
                    {problem.kind === "error" && (
                      <button type="button" onClick={retry} className="rounded-md border border-current/30 px-2.5 py-1 text-xs hover:bg-white/[0.06]">
                        Try again
                      </button>
                    )}
                    <a
                      href={builtBy.url}
                      target="_blank"
                      rel="noopener"
                      className="rounded-md border border-current/30 px-2.5 py-1 text-xs hover:bg-white/[0.06]"
                    >
                      Contact {builtBy.name} instead
                    </a>
                  </div>
                </div>
              )}

              {userTurns >= 2 && !pending && !problem && (
                <div className="flex justify-start">
                  <a
                    href={builtBy.url}
                    target="_blank"
                    rel="noopener"
                    className="nx-neon-border rounded-[10px] bg-white/[0.03] px-3 py-2 text-[0.8rem] text-text hover:bg-white/[0.07]"
                  >
                    Get a solution like this from {builtBy.name}
                  </a>
                </div>
              )}
            </div>

            {/* composer */}
            <form
              className="border-t border-line p-3"
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              {atLimit ? (
                <p className="px-1 py-2 text-center text-[0.8rem] text-muted">
                  This conversation reached its length limit.{" "}
                  <button type="button" onClick={reset} className="text-cyan underline-offset-2 hover:underline">
                    Start a new one
                  </button>
                </p>
              ) : (
                <>
                  <div className="flex items-end gap-2 rounded-[12px] border border-line bg-white/[0.03] p-1.5 focus-within:border-cyan/50">
                    <label htmlFor="nx-chat-input" className="sr-only">
                      Message
                    </label>
                    <textarea
                      id="nx-chat-input"
                      ref={inputRef}
                      rows={1}
                      value={input}
                      maxLength={MAX_CHARS + 200}
                      onChange={(e) => {
                        setInput(e.target.value);
                        if (inputError) setInputError(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                          e.preventDefault();
                          submit();
                        }
                      }}
                      placeholder="Tell me about your business…"
                      className="max-h-32 min-h-[40px] flex-1 resize-none bg-transparent px-2.5 py-2 text-[0.9rem] text-text placeholder:text-faint focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={pending}
                      aria-label="Send message"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[image:var(--nx-grad)] text-white transition-opacity disabled:opacity-40"
                    >
                      <ArrowUp size={18} />
                    </button>
                  </div>
                  <div className="mt-1.5 flex justify-between px-1 text-[0.7rem]">
                    <span className={inputError ? "text-danger" : "text-faint"}>
                      {inputError ?? "Enter to send, Shift+Enter for a new line"}
                    </span>
                    <span className={input.length > MAX_CHARS ? "text-danger" : "text-faint"}>
                      {input.length}/{MAX_CHARS}
                    </span>
                  </div>
                </>
              )}
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
