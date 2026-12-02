"use client";

import { useEffect, useState } from "react";
import { CloseIcon, SearchIcon, VideoCameraIcon } from "./icons";

interface JoinModalProps {
  open: boolean;
  title: string;
  subtitle: string;
  label: string;
  emptyText: string;
  suggestedRooms: { id: string; name: string; roomUrl: string }[];
  onClose: () => void;
  onJoinRoom: (target: string) => void;
}

export function JoinModal({
  open,
  title,
  subtitle,
  label,
  emptyText,
  suggestedRooms,
  onClose,
  onJoinRoom,
}: JoinModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? suggestedRooms.filter(
        (r) =>
          r.name.toLowerCase().includes(trimmed) ||
          r.roomUrl.toLowerCase().includes(trimmed)
      )
    : [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#00000066] p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="wx-join-dialog-title"
        className="flex h-[500px] w-full max-w-[432px] flex-col rounded-lg border border-[var(--wx-border-subtle)] bg-[var(--wx-bg-shell)] p-6 text-[var(--wx-text-primary)] shadow-[var(--wx-elevation-2)]"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="wx-join-dialog-title" className="text-base font-bold leading-6">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-full p-1 text-[var(--wx-text-secondary)] transition-colors hover:bg-[var(--wx-btn-ghost-hover)] hover:text-[var(--wx-text-primary)]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-2 pr-1 text-xs leading-[18px] text-[var(--wx-text-secondary)]">
          {subtitle}
        </p>

        <label
          htmlFor="wx-join-search-input"
          className="mt-4 block text-sm font-medium leading-5 text-[var(--wx-text-primary)]"
        >
          {label}
        </label>

        <div className="mt-2 flex h-9 items-center gap-2 rounded-lg border border-[var(--wx-border-button)] px-3 focus-within:border-[var(--wx-focus-ring)] focus-within:shadow-[0_0_0_2px_rgba(100,180,250,0.28)]">
          <SearchIcon className="h-3.5 w-3.5 shrink-0 text-[var(--wx-text-secondary)]" />
          <input
            id="wx-join-search-input"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder=""
            className="h-5 w-full bg-transparent text-sm font-normal leading-5 text-[var(--wx-text-primary)] focus:outline-none"
          />
        </div>

        <div className="mt-4 flex flex-1 flex-col">
          {!trimmed ? (
            <div className="flex flex-1 items-center justify-center px-6 text-center">
              <p className="text-xs leading-4 text-[var(--wx-text-secondary)]">
                {emptyText}
              </p>
            </div>
          ) : matches.length > 0 ? (
            <div className="flex flex-col gap-1">
              {matches.map((room) => (
                <div
                  key={room.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-[var(--wx-border-subtle)] bg-[var(--wx-bg-secondary)] px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[var(--wx-text-primary)]">
                      {room.name}
                    </p>
                    <p className="truncate text-xs text-[var(--wx-text-secondary)]">
                      {room.roomUrl}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJoinRoom(room.name)}
                    className="shrink-0 rounded-[20px] bg-[var(--wx-join)] px-3 py-1 text-xs font-medium text-[var(--wx-text-primary)] hover:bg-[var(--wx-join-hover)]"
                  >
                    Join
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-3 pt-10 text-center">
              <VideoCameraIcon className="h-7 w-7 text-[var(--wx-text-secondary)]" />
              <p className="text-xs text-[var(--wx-text-secondary)]">
                Join meeting &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => onJoinRoom(query)}
                className="rounded-[20px] bg-[var(--wx-join)] px-4 py-1.5 text-sm font-medium text-[var(--wx-text-primary)] hover:bg-[var(--wx-join-hover)]"
              >
                Join meeting
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
