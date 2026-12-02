"use client";

import { useRef, useState } from "react";
import { CiscoAiMarkIcon, CloseIcon, SendIcon } from "./icons";

interface AiSidecarProps {
  open: boolean;
  title: string;
  greeting: string;
  prompts: string[];
  disclaimer: string;
  placeholder: string;
  onClose: () => void;
}

interface AiChatEntry {
  id: string;
  role: "user" | "assistant";
  text: string;
}

export function AiSidecar({
  open,
  title,
  greeting,
  prompts,
  disclaimer,
  placeholder,
  onClose,
}: AiSidecarProps) {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<AiChatEntry[]>([]);
  const seqRef = useRef(0);

  if (!open) return null;

  const submitPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    seqRef.current += 1;
    const seq = seqRef.current;
    setEntries((prev) => [
      ...prev,
      { id: `u-${seq}`, role: "user", text: trimmed },
      {
        id: `a-${seq}`,
        role: "assistant",
        text: `Drafted action for "${trimmed}". Connect your Webex organization services to execute live scheduling and summaries.`,
      },
    ]);
    setInput("");
  };

  return (
    <section
      aria-label="AI Chat"
      className="my-3 mr-3 hidden w-[336px] shrink-0 flex-col rounded-2xl bg-transparent text-[var(--wx-text-primary)] lg:flex"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <h2 className="text-base font-medium leading-6 text-[var(--wx-text-primary)]">
          {title}
        </h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={entries.length === 0}
            onClick={() => setEntries([])}
            aria-label="Clear AI conversation"
            className="rounded-full p-1.5 text-xs text-[var(--wx-text-secondary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Cisco AI Assistant"
            className="rounded-full p-1.5 text-[var(--wx-text-secondary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="wx-scroll flex flex-1 flex-col overflow-y-auto px-4">
        {entries.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-3 text-center">
            <CiscoAiMarkIcon className="h-9 w-9" />
            <p className="mt-4 text-sm font-medium text-[var(--wx-text-primary)]">
              {greeting}
            </p>
            <div className="mt-5 flex w-full flex-col gap-2.5">
              {prompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => submitPrompt(prompt)}
                  className="w-full rounded-lg bg-[var(--wx-bg-glass)] px-3 py-2 text-center text-sm font-medium text-[var(--wx-text-primary)] transition-colors hover:bg-[#ffffff29]"
                >
                  {prompt}
                </button>
              ))}
            </div>
            <p className="mt-5 text-xs leading-4 text-[var(--wx-text-secondary)]">
              {disclaimer}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3 py-2">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className={`rounded-xl px-3 py-2 text-xs leading-5 ${
                  entry.role === "user"
                    ? "ml-6 bg-[var(--wx-accent)] text-[var(--wx-text-primary)]"
                    : "mr-4 bg-[var(--wx-bg-tertiary)] text-[var(--wx-text-primary)]"
                }`}
              >
                {entry.text}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Composer */}
      <div className="p-3">
        <div className="flex flex-col rounded-xl border border-[var(--wx-border-subtle)] bg-[var(--wx-bg-canvas)] px-3 py-2.5 focus-within:border-[var(--wx-focus-ring)]">
          <textarea
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submitPrompt(input);
              }
            }}
            placeholder={placeholder}
            className="resize-none bg-transparent text-sm text-[var(--wx-text-primary)] placeholder:text-[var(--wx-text-secondary)] focus:outline-none"
          />
          <div className="mt-1 flex justify-end">
            <button
              type="button"
              disabled={!input.trim()}
              onClick={() => submitPrompt(input)}
              aria-label="Send AI prompt"
              className="rounded-full p-1 text-[var(--wx-text-primary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)] disabled:cursor-not-allowed disabled:text-[var(--wx-text-disabled)]"
            >
              <SendIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
