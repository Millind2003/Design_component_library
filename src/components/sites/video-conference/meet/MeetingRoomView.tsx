"use client";

import { useRef, useState } from "react";
import type { MeetRoomPanelId, MeetSuiteData } from "./types";
import {
  CameraIcon,
  CameraOffIcon,
  CaptionsIcon,
  ChatBubbleIcon,
  ChevronIcon,
  CloseIcon,
  CopyIcon,
  DotsVerticalIcon,
  EmojiSmileIcon,
  GeminiPenNotesIcon,
  GeminiSparkleIcon,
  HandRaiseIcon,
  HostLockIcon,
  InfoOutlineIcon,
  MicIcon,
  MicOffIcon,
  PeopleGroupIcon,
  PhoneHangupIcon,
  PresentScreenIcon,
  SearchIcon,
  SendArrowIcon,
  ToolsShapesIcon,
} from "./icons";

interface MeetingRoomViewProps {
  data: MeetSuiteData;
  initialMuted?: boolean;
  initialPanel?: MeetRoomPanelId | null;
  onLeave: () => void;
  onOpenSettings: () => void;
  onNotice: (msg: string) => void;
}

interface ChatMsg {
  id: string;
  sender: string;
  time: string;
  text: string;
}

export function MeetingRoomView({
  data,
  initialMuted = false,
  initialPanel = null,
  onLeave,
  onOpenSettings,
  onNotice,
}: MeetingRoomViewProps) {
  const [micMuted, setMicMuted] = useState(initialMuted);
  const [camOff, setCamOff] = useState(initialMuted);
  const [readyCardOpen, setReadyCardOpen] = useState(!initialMuted && !initialPanel);
  const [micTooltipOpen, setMicTooltipOpen] = useState(initialMuted);
  const [reactionsOpen, setReactionsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const [activePanel, setActivePanel] = useState<MeetRoomPanelId | null>(initialPanel);
  const [toolsTab, setToolsTab] = useState<"tools" | "addons">("tools");
  const [allowChat, setAllowChat] = useState(true);
  const [chatInput, setChatInput] = useState("");
  const [chatMsgs, setChatMsgs] = useState<ChatMsg[]>([]);
  const [peopleQuery, setPeopleQuery] = useState("");
  const [geminiPrompt, setGeminiPrompt] = useState("");
  const [floatingReaction, setFloatingReaction] = useState<string | null>(null);
  const msgSeqRef = useRef(0);

  const togglePanel = (panel: MeetRoomPanelId) => {
    setActivePanel((cur) => (cur === panel ? null : panel));
  };

  const sendChat = () => {
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    msgSeqRef.current += 1;
    setChatMsgs((prev) => [
      ...prev,
      {
        id: `m-${msgSeqRef.current}`,
        sender: "You",
        time: data.room.timeLabel,
        text: trimmed,
      },
    ]);
    setChatInput("");
  };

  const triggerReaction = (emoji: string) => {
    setFloatingReaction(emoji);
    onNotice(`Sent reaction ${emoji}`);
    window.setTimeout(() => setFloatingReaction(null), 1400);
  };

  return (
    <div className="gm-root flex h-screen w-full flex-col overflow-hidden bg-[var(--gm-dark-bg)] text-[var(--gm-dark-ink)]">
      {/* Top Bar */}
      <header className="flex h-16 shrink-0 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-[var(--gm-dark-ink)]">
            {data.room.timeLabel}
          </span>
          <span className="text-[var(--gm-dark-ink-muted)]">|</span>
          <span className="text-sm font-medium text-[var(--gm-dark-ink)]">
            {data.room.code}
          </span>
          <button
            type="button"
            aria-label="Meeting details"
            onClick={() => togglePanel("details")}
            className="ml-1 flex h-8 w-8 items-center justify-center rounded-full text-[var(--gm-dark-ink-muted)] hover:bg-white/10"
          >
            <InfoOutlineIcon className="h-[18px] w-[18px]" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="People"
            onClick={() => togglePanel("people")}
            className="flex h-9 items-center gap-2 rounded-full bg-[var(--gm-dark-surface-high)] pl-1.5 pr-3 text-xs font-medium text-[var(--gm-dark-ink)] hover:bg-[var(--gm-dark-surface-highest)]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1a73e8] text-[11px] font-semibold text-white">
              {data.user.initials}
            </span>
            <span>1</span>
          </button>

          <button
            type="button"
            aria-label="Take notes with Gemini"
            onClick={() => onNotice("Gemini notes available in Workspace")}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--gm-dark-surface-high)] text-[var(--gm-dark-ink)] hover:bg-[var(--gm-dark-surface-highest)]"
          >
            <GeminiPenNotesIcon className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Center Stage + Optional Right Panel */}
      <div className="relative flex min-h-0 flex-1 gap-4 px-4 pb-2">
        <div className="relative flex min-w-0 flex-1 items-center justify-center">
          {/* Video Tile */}
          <div className="relative flex h-full w-full max-w-[1335px] items-center justify-center overflow-hidden rounded-2xl bg-[#1b3947]">
            {camOff ? (
              <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,#244d5e_0%,#183542_60%,#122833_100%)]">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#1a73e8] text-4xl font-medium text-white shadow-lg">
                  {data.user.initials}
                </div>
              </div>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_25%,#2d4259_0%,#1a222b_65%,#141619_100%)]">
                <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-white/20 bg-[#1a73e8]/90 text-4xl font-medium text-white shadow-xl">
                  {data.user.initials}
                </div>
                <span className="mt-3 rounded-full bg-black/35 px-3 py-1 text-xs text-white/85">
                  Camera preview active
                </span>
              </div>
            )}

            {/* Top-right mic muted badge */}
            {micMuted && (
              <span
                aria-label="Microphone is muted"
                className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-[var(--gm-dark-ink)]"
              >
                <MicOffIcon className="h-4 w-4" />
              </span>
            )}

            {/* Floating reaction animation */}
            {floatingReaction && (
              <div className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-5xl">
                {floatingReaction}
              </div>
            )}

            {/* Bottom-left participant label */}
            <div className="absolute bottom-4 left-4 rounded-md bg-black/45 px-2.5 py-1 text-sm font-medium text-white">
              {data.user.name}
            </div>

            {captionsOn && (
              <div className="absolute bottom-14 left-1/2 -translate-x-1/2 rounded-lg bg-black/70 px-4 py-1.5 text-sm text-white">
                Captions are turned on (English)
              </div>
            )}
          </div>

          {/* "Your meeting's ready" Light Floating Card */}
          {readyCardOpen && (
            <div className="absolute bottom-6 left-4 z-30 w-[340px] rounded-lg bg-white p-6 text-[#1f1f1f] shadow-[var(--gm-shadow-dialog)] sm:w-[360px]">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-[18px] font-normal leading-6 text-[#1f1f1f]">
                  {data.room.readyTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => setReadyCardOpen(false)}
                  aria-label="Close"
                  className="rounded-full p-1 text-[#5f6368] hover:bg-black/5"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setReadyCardOpen(false);
                  setActivePanel("people");
                }}
                className="mt-4 inline-flex h-10 items-center gap-2 rounded-[20px] bg-[#0b57d0] px-4 text-sm font-medium text-white hover:brightness-95"
              >
                <PeopleGroupIcon className="h-4 w-4" />
                <span>Add others</span>
              </button>

              <p className="mt-4 text-xs leading-4 text-[#444746]">
                {data.room.readySubtitle}
              </p>

              <div className="mt-2.5 flex h-10 items-center justify-between gap-2 rounded bg-[#f1f3f4] px-3">
                <span className="truncate text-sm text-[#1f1f1f]">
                  meet.google.com/{data.room.code}
                </span>
                <button
                  type="button"
                  aria-label="Copy link"
                  onClick={() => {
                    if (typeof navigator !== "undefined" && navigator.clipboard) {
                      navigator.clipboard
                        .writeText(`https://meet.google.com/${data.room.code}`)
                        .catch(() => {});
                    }
                    onNotice("Copied meeting link");
                  }}
                  className="rounded-full p-1 text-[#444746] hover:bg-black/5"
                >
                  <CopyIcon className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex items-center gap-2.5">
                <img
                  src={data.assets.securityShieldBg}
                  alt=""
                  className="h-6 w-6 shrink-0"
                />
                <p className="text-[11px] leading-4 text-[#444746]">
                  {data.room.securityNote}
                </p>
              </div>

              <p className="mt-3 text-[11px] text-[#5f6368]">
                Joined as {data.user.email}
              </p>
            </div>
          )}
        </div>

        {/* Right Side Panel (360px) */}
        {activePanel && (
          <aside
            aria-label="Side panel"
            className="flex h-full w-full max-w-[360px] shrink-0 flex-col rounded-[20px] bg-[var(--gm-panel-bg)] p-5 text-[var(--gm-dark-ink)]"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-normal text-[var(--gm-dark-ink)]">
                {activePanel === "details"
                  ? "Meeting details"
                  : activePanel === "people"
                    ? "People"
                    : activePanel === "chat"
                      ? "In-call messages"
                      : activePanel === "tools"
                        ? "Meeting tools"
                        : "Host controls"}
              </h2>
              <button
                type="button"
                aria-label="Close side panel"
                onClick={() => setActivePanel(null)}
                className="rounded-full p-1.5 text-[var(--gm-dark-ink-muted)] hover:bg-white/10"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            {activePanel === "details" && (
              <div className="mt-5 flex flex-col gap-4">
                <div>
                  <p className="text-sm font-medium text-[var(--gm-dark-ink)]">
                    Joining info
                  </p>
                  <p className="mt-1.5 text-sm text-[var(--gm-dark-ink-muted)]">
                    https://meet.google.com/{data.room.code}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNotice("Copied joining info")}
                    className="mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium text-[var(--gm-dark-primary)] hover:bg-white/10"
                  >
                    <CopyIcon className="h-4 w-4" />
                    <span>Copy joining info</span>
                  </button>
                </div>
                <div className="border-t border-white/15 pt-4 text-xs text-[var(--gm-dark-ink-muted)]">
                  Google Calendar attachments show up here
                </div>
              </div>
            )}

            {activePanel === "people" && (
              <div className="mt-4 flex flex-1 flex-col">
                <button
                  type="button"
                  onClick={() => onNotice("Invite people dialog")}
                  className="inline-flex h-10 w-fit items-center gap-2 rounded-[20px] bg-[#004a77] px-4 text-sm font-medium text-[#c2e7ff] hover:brightness-110"
                >
                  <PeopleGroupIcon className="h-4 w-4" />
                  <span>Add people</span>
                </button>

                <div className="mt-4 flex h-11 items-center gap-2.5 rounded border border-white/30 px-3">
                  <SearchIcon className="h-4 w-4 text-[var(--gm-dark-ink-muted)]" />
                  <input
                    type="text"
                    value={peopleQuery}
                    onChange={(e) => setPeopleQuery(e.target.value)}
                    placeholder="Search for people"
                    className="w-full bg-transparent text-sm text-[var(--gm-dark-ink)] placeholder:text-[var(--gm-dark-ink-muted)] focus:outline-none"
                  />
                </div>

                <p className="mt-5 text-[11px] font-medium tracking-wider text-[var(--gm-dark-ink-muted)] uppercase">
                  In the meeting
                </p>

                <div className="mt-2 rounded-lg border border-white/15 p-3">
                  <div className="flex items-center justify-between text-sm font-medium">
                    <span>Contributors</span>
                    <span>1</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a73e8] text-xs font-semibold text-white">
                        {data.user.initials}
                      </span>
                      <div>
                        <p className="text-sm text-[var(--gm-dark-ink)]">
                          {data.user.name} (You)
                        </p>
                        <p className="text-xs text-[var(--gm-dark-ink-muted)]">
                          Meeting host
                        </p>
                      </div>
                    </div>
                    {micMuted && (
                      <MicOffIcon className="h-4 w-4 text-[var(--gm-dark-ink-muted)]" />
                    )}
                  </div>
                </div>
              </div>
            )}

            {activePanel === "chat" && (
              <div className="mt-4 flex flex-1 flex-col justify-between overflow-hidden">
                <div>
                  <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2.5 text-xs">
                    <span>Let participants send messages</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={allowChat}
                      onClick={() => setAllowChat((v) => !v)}
                      className={`h-5 w-9 rounded-full p-0.5 transition-colors ${
                        allowChat ? "bg-[var(--gm-dark-primary)]" : "bg-white/25"
                      }`}
                    >
                      <span
                        className={`block h-4 w-4 rounded-full bg-[#131314] transition-transform ${
                          allowChat ? "translate-x-4" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>

                  <div className="mt-3 rounded-lg bg-white/5 p-3 text-center text-xs text-[var(--gm-dark-ink-muted)]">
                    <p className="font-medium text-[var(--gm-dark-ink)]">
                      Continuous chat is turned off
                    </p>
                    <p className="mt-1 leading-4">
                      Messages will not be saved when the call ends.
                    </p>
                  </div>
                </div>

                <div className="my-3 flex flex-1 flex-col justify-end overflow-y-auto">
                  {chatMsgs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-4 text-center">
                      <img
                        src={data.assets.emptyChatDark}
                        alt=""
                        className="h-36 w-auto"
                      />
                      <p className="mt-2 text-xs text-[var(--gm-dark-ink-muted)]">
                        No chat messages yet
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2.5">
                      {chatMsgs.map((msg) => (
                        <div key={msg.id} className="text-xs">
                          <span className="font-semibold">{msg.sender}</span>{" "}
                          <span className="text-[var(--gm-dark-ink-muted)]">
                            {msg.time}
                          </span>
                          <p className="mt-0.5 text-sm">{msg.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendChat();
                  }}
                  className="flex items-center gap-2 rounded-full bg-[var(--gm-dark-surface-high)] px-4 py-2.5"
                >
                  <input
                    type="text"
                    disabled={!allowChat}
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Send a message"
                    className="w-full bg-transparent text-sm text-[var(--gm-dark-ink)] placeholder:text-[var(--gm-dark-ink-muted)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!chatInput.trim()}
                    aria-label="Send message"
                    className="text-[var(--gm-dark-primary)] disabled:text-white/30"
                  >
                    <SendArrowIcon className="h-4 w-4" />
                  </button>
                </form>
              </div>
            )}

            {activePanel === "tools" && (
              <div className="mt-4 flex flex-1 flex-col overflow-y-auto">
                <div className="grid grid-cols-2 border-b border-white/15">
                  {(["tools", "addons"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setToolsTab(t)}
                      className={`h-11 text-sm font-medium capitalize ${
                        toolsTab === t
                          ? "border-b-2 border-[var(--gm-dark-primary)] text-[var(--gm-dark-primary)]"
                          : "text-[var(--gm-dark-ink-muted)]"
                      }`}
                    >
                      {t === "addons" ? "Add-ons" : "Tools"}
                    </button>
                  ))}
                </div>

                {toolsTab === "tools" ? (
                  <div className="mt-4 flex flex-col gap-2.5">
                    {data.room.toolsAvailable.map((tool) => (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => onNotice(`${tool.title} tool toggled`)}
                        className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-left hover:bg-white/15"
                      >
                        <div>
                          <p className="text-sm font-medium">{tool.title}</p>
                          <p className="text-xs text-[var(--gm-dark-ink-muted)]">
                            {tool.subtitle}
                          </p>
                        </div>
                        <ChevronIcon direction="right" className="h-4 w-4" />
                      </button>
                    ))}

                    <p className="mt-3 text-xs font-medium text-[var(--gm-dark-ink)]">
                      Premium or unavailable features
                    </p>
                    <div className="flex flex-col gap-2 opacity-55">
                      {data.room.toolsUnavailable.map((tool) => (
                        <div
                          key={tool.id}
                          className="rounded-2xl bg-white/5 px-4 py-2.5"
                        >
                          <p className="text-sm font-medium">{tool.title}</p>
                          <p className="text-xs text-[var(--gm-dark-ink-muted)]">
                            {tool.subtitle}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-1 items-center justify-center text-center text-xs text-[var(--gm-dark-ink-muted)]">
                    No Google Workspace add-ons installed.
                  </div>
                )}
              </div>
            )}

            {activePanel === "host" && (
              <div className="mt-5 flex flex-col gap-3 text-sm text-[var(--gm-dark-ink-muted)]">
                <p className="text-[var(--gm-dark-ink)]">Host management</p>
                <p className="text-xs">
                  Let participants share screen, send reactions, and post chat
                  messages.
                </p>
              </div>
            )}
          </aside>
        )}
      </div>

      {/* Bottom Bar */}
      <footer className="relative flex h-[76px] shrink-0 items-center justify-between px-4 pb-2">
        {/* Left: Ask Gemini Pill */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (geminiPrompt.trim()) {
              onNotice(`Asked Gemini: "${geminiPrompt.trim()}"`);
              setGeminiPrompt("");
            }
          }}
          className="hidden h-[56px] w-[320px] items-center gap-2.5 rounded-[28px] bg-[var(--gm-dark-surface)] px-3.5 lg:flex xl:w-[360px]"
        >
          <GeminiSparkleIcon className="h-5 w-5 shrink-0" />
          <input
            type="text"
            value={geminiPrompt}
            onChange={(e) => setGeminiPrompt(e.target.value)}
            placeholder="Ask Gemini"
            aria-label="Ask Gemini"
            className="min-w-0 flex-1 bg-transparent text-sm text-[var(--gm-dark-ink)] placeholder:text-[var(--gm-dark-ink-muted)] focus:outline-none"
          />
          <span className="rounded border border-white/25 px-1.5 py-0.5 text-[11px] text-[var(--gm-dark-ink-muted)]">
            Only you
          </span>
          <button
            type="submit"
            disabled={!geminiPrompt.trim()}
            aria-label="Submit Gemini prompt"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-[var(--gm-dark-ink)] disabled:opacity-40"
          >
            <SendArrowIcon className="h-3.5 w-3.5" />
          </button>
        </form>

        {/* Center: Call Controls Dock */}
        <div className="relative mx-auto flex flex-col items-center">
          {/* Mic Off Tooltip */}
          {micTooltipOpen && micMuted && (
            <div className="absolute -top-20 left-0 z-30 flex w-60 items-start justify-between gap-2 rounded-lg bg-[#282a2c] p-3 text-xs leading-4 text-[var(--gm-dark-ink)] shadow-lg">
              <span>
                Are you talking? Your mic is off. Click the mic to turn it on.
              </span>
              <button
                type="button"
                aria-label="Dismiss mic tip"
                onClick={() => setMicTooltipOpen(false)}
                className="text-[var(--gm-dark-ink-muted)] hover:text-white"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Reactions Bar */}
          {reactionsOpen && (
            <div className="absolute -top-14 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#1e1f20] px-3 py-1.5 shadow-xl">
              {data.room.reactions.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => triggerReaction(emoji)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-xl transition-transform hover:scale-115 hover:bg-white/10"
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}

          {/* More Options Menu */}
          {moreOpen && (
            <ul
              role="menu"
              className="absolute -top-[498px] right-16 z-40 w-[320px] rounded-xl bg-[var(--gm-dark-surface-high)] p-1.5 shadow-2xl"
            >
              {data.room.moreOptions.map((opt) => (
                <li key={opt.id}>
                  <button
                    type="button"
                    disabled={opt.disabled}
                    onClick={() => {
                      setMoreOpen(false);
                      if (opt.id === "settings") {
                        onOpenSettings();
                      } else {
                        onNotice(opt.label);
                      }
                    }}
                    className="flex min-h-11 w-full flex-col justify-center rounded px-3 py-2 text-left text-sm text-[var(--gm-dark-ink)] hover:bg-white/10 disabled:opacity-45"
                  >
                    <span>{opt.label}</span>
                    {opt.sublabel && (
                      <span className="text-xs text-[var(--gm-dark-ink-muted)]">
                        {opt.sublabel}
                      </span>
                    )}
                  </button>
                  {opt.dividerAfter && (
                    <div className="my-1 h-px bg-white/15" />
                  )}
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center gap-2 rounded-[28px] bg-[#131314]/85 p-1">
            {/* Mic Split Control */}
            <div
              className={`flex h-12 items-center transition-all ${
                micMuted
                  ? "rounded-xl bg-[var(--gm-dark-muted-bg)]"
                  : "rounded-3xl bg-[var(--gm-dark-surface-high)]"
              }`}
            >
              <button
                type="button"
                aria-label="Audio settings"
                onClick={onOpenSettings}
                className="flex h-12 w-9 items-center justify-center pl-1 text-[var(--gm-dark-ink-muted)]"
              >
                <ChevronIcon direction="up" className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label={micMuted ? "Turn on microphone" : "Turn off microphone"}
                onClick={() => setMicMuted((m) => !m)}
                className={`flex h-12 w-12 items-center justify-center transition-all ${
                  micMuted
                    ? "rounded-xl bg-[var(--gm-dark-muted-fg)] text-[var(--gm-dark-muted-bg)]"
                    : "rounded-3xl bg-[var(--gm-dark-surface-highest)] text-[var(--gm-dark-ink)]"
                }`}
              >
                {micMuted ? (
                  <MicOffIcon className="h-5 w-5" />
                ) : (
                  <MicIcon className="h-5 w-5" />
                )}
              </button>
            </div>

            {/* Camera Split Control */}
            <div
              className={`flex h-12 items-center transition-all ${
                camOff
                  ? "rounded-xl bg-[var(--gm-dark-muted-bg)]"
                  : "rounded-3xl bg-[var(--gm-dark-surface-high)]"
              }`}
            >
              <button
                type="button"
                aria-label="Video settings"
                onClick={onOpenSettings}
                className="flex h-12 w-9 items-center justify-center pl-1 text-[var(--gm-dark-ink-muted)]"
              >
                <ChevronIcon direction="up" className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label={camOff ? "Turn on camera" : "Turn off camera"}
                onClick={() => setCamOff((c) => !c)}
                className={`flex h-12 w-12 items-center justify-center transition-all ${
                  camOff
                    ? "rounded-xl bg-[var(--gm-dark-muted-fg)] text-[var(--gm-dark-muted-bg)]"
                    : "rounded-3xl bg-[var(--gm-dark-surface-highest)] text-[var(--gm-dark-ink)]"
                }`}
              >
                {camOff ? (
                  <CameraOffIcon className="h-5 w-5" />
                ) : (
                  <CameraIcon className="h-5 w-5" />
                )}
              </button>
            </div>

            <button
              type="button"
              aria-label="Share screen"
              onClick={() => onNotice("Select screen or window to share")}
              className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[var(--gm-dark-surface-highest)] text-[var(--gm-dark-ink)] hover:brightness-110"
            >
              <PresentScreenIcon className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Send a reaction"
              aria-pressed={reactionsOpen}
              onClick={() => setReactionsOpen((o) => !o)}
              className={`flex h-12 w-12 items-center justify-center transition-all ${
                reactionsOpen
                  ? "rounded-xl bg-[var(--gm-dark-primary)] text-[var(--gm-dark-on-primary)]"
                  : "rounded-3xl bg-[var(--gm-dark-surface-highest)] text-[var(--gm-dark-ink)] hover:brightness-110"
              }`}
            >
              <EmojiSmileIcon className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Captions and translation"
              aria-pressed={captionsOn}
              onClick={() => setCaptionsOn((c) => !c)}
              className={`hidden h-12 w-12 items-center justify-center sm:flex ${
                captionsOn
                  ? "rounded-xl bg-[var(--gm-dark-primary)] text-[var(--gm-dark-on-primary)]"
                  : "rounded-3xl bg-[var(--gm-dark-surface-highest)] text-[var(--gm-dark-ink)] hover:brightness-110"
              }`}
            >
              <CaptionsIcon className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Raise hand"
              aria-pressed={handRaised}
              onClick={() => setHandRaised((h) => !h)}
              className={`hidden h-12 w-12 items-center justify-center sm:flex ${
                handRaised
                  ? "rounded-xl bg-[var(--gm-dark-primary)] text-[var(--gm-dark-on-primary)]"
                  : "rounded-3xl bg-[var(--gm-dark-surface-highest)] text-[var(--gm-dark-ink)] hover:brightness-110"
              }`}
            >
              <HandRaiseIcon className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="More options"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((o) => !o)}
              className="flex h-12 w-9 items-center justify-center rounded-3xl bg-[var(--gm-dark-surface-highest)] text-[var(--gm-dark-ink)] hover:brightness-110"
            >
              <DotsVerticalIcon className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Leave call"
              onClick={onLeave}
              className="flex h-12 w-[72px] items-center justify-center rounded-3xl bg-[var(--gm-danger)] text-white transition-all hover:brightness-110"
            >
              <PhoneHangupIcon className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Right: Panel Navigation Pill */}
        <nav
          aria-label="Meeting side panels"
          className="hidden h-14 items-center gap-1 rounded-[32px] bg-[var(--gm-dark-surface)] px-1 md:flex"
        >
          <button
            type="button"
            aria-label="Chat with everyone"
            onClick={() => togglePanel("chat")}
            className={`flex h-12 w-12 items-center justify-center rounded-3xl ${
              activePanel === "chat"
                ? "bg-[var(--gm-dark-primary)] text-[var(--gm-dark-on-primary)]"
                : "text-[var(--gm-dark-ink)] hover:bg-white/10"
            }`}
          >
            <ChatBubbleIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Meeting tools"
            onClick={() => togglePanel("tools")}
            className={`flex h-12 w-12 items-center justify-center rounded-3xl ${
              activePanel === "tools"
                ? "bg-[var(--gm-dark-primary)] text-[var(--gm-dark-on-primary)]"
                : "text-[var(--gm-dark-ink)] hover:bg-white/10"
            }`}
          >
            <ToolsShapesIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Host controls"
            onClick={() => togglePanel("host")}
            className={`flex h-12 w-12 items-center justify-center rounded-3xl ${
              activePanel === "host"
                ? "bg-[var(--gm-dark-primary)] text-[var(--gm-dark-on-primary)]"
                : "text-[var(--gm-dark-ink)] hover:bg-white/10"
            }`}
          >
            <HostLockIcon className="h-5 w-5" />
          </button>
        </nav>
      </footer>
    </div>
  );
}
