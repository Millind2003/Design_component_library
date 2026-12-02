"use client";

import React, { useRef, useState } from "react";
import {
  BellOff,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flag,
  MessageSquare,
  MoreHorizontal,
  Paperclip,
  Pin,
  Search,
  Send,
  Settings,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Users,
  Video,
  X,
} from "lucide-react";
import {
  LARK_CHAT_THREADS,
  LARK_INITIAL_FILTERS,
} from "./data";
import type { LarkChatThread, LarkFilterItem, LarkScreen } from "./types";
import { LarkAvatarCircle, LarkSparkleBrandSVG } from "./icons";

interface MessengerViewProps {
  screen: LarkScreen;
  onNavigateScreen: (screen: LarkScreen) => void;
  onShowToast: (msg: string) => void;
}

export function MessengerView({
  screen,
  onNavigateScreen,
  onShowToast,
}: MessengerViewProps) {
  const [threads, setThreads] = useState<LarkChatThread[]>(LARK_CHAT_THREADS);
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(
    screen === "messenger" ? null : "ai-consultant"
  );
  const [filterCollapsed, setFilterCollapsed] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Chats");
  const [filters, setFilters] = useState<LarkFilterItem[]>(LARK_INITIAL_FILTERS);
  const [editFilterOpen, setEditFilterOpen] = useState(screen === "edit-filter");
  const [settingsOpen, setSettingsOpen] = useState(screen === "chat-settings");
  const [chatSearch, setChatSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [muteNotifications, setMuteNotifications] = useState(false);
  const [pinChat, setPinChat] = useState(true);
  const msgSeq = useRef(100);

  const activeThread = threads.find((t) => t.id === selectedThreadId) ?? null;

  const visibleThreads = threads.filter((t) => {
    const matchesSearch =
      !chatSearch.trim() ||
      t.name.toLowerCase().includes(chatSearch.toLowerCase()) ||
      t.subtitle.toLowerCase().includes(chatSearch.toLowerCase());
    if (!matchesSearch) return false;
    if (activeFilter === "Unread") return Boolean(t.unreadCount);
    if (activeFilter === "@Mentions") return t.category === "@Mentions";
    if (activeFilter === "Muted") return t.category === "Muted";
    if (activeFilter === "Bots") return Boolean(t.isBot);
    return true;
  });

  const handleSendMessage = (textToSend?: string) => {
    const body = (textToSend ?? draft).trim();
    if (!body || !activeThread) return;

    msgSeq.current += 1;
    const userId = `u-${msgSeq.current}`;

    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              subtitle: `You: ${body}`,
              time: "Just now",
              unreadCount: 0,
              messages: [
                ...t.messages,
                {
                  id: userId,
                  sender: "Millind Sinha",
                  isMe: true,
                  time: "15:36",
                  content: body,
                },
                ...(t.isBot
                  ? [
                      {
                        id: `${userId}-reply`,
                        sender: t.name,
                        isBot: true,
                        time: "15:36",
                        content: `Got it! Here is a quick shortcut for "${body}": click Meetings on the left rail to start or join Millind Meet (ID: 279 856 839), or open Docs Templates to create structured notes.`,
                      },
                    ]
                  : []),
              ],
            }
          : t
      )
    );
    if (!textToSend) setDraft("");
  };

  const toggleFilterItem = (id: string) => {
    setFilters((prev) =>
      prev.map((f) => (f.id === id && !f.locked ? { ...f, enabled: !f.enabled } : f))
    );
  };

  return (
    <div className="flex flex-1 min-h-0 bg-[#1a1a1a] text-[#ebebeb] relative overflow-hidden">
      {/* Left Collapsible Filter Column */}
      <div
        className={`border-r border-white/10 bg-[#1e1e1e] flex flex-col shrink-0 transition-all duration-150 ${
          filterCollapsed ? "w-11" : "w-[152px]"
        }`}
      >
        <div className="h-12 px-3 flex items-center justify-between border-b border-white/8">
          {!filterCollapsed && (
            <span className="text-[12px] font-semibold text-[#a6a6a6] tracking-wide uppercase">
              Filter
            </span>
          )}
          <button
            type="button"
            onClick={() => setFilterCollapsed((p) => !p)}
            title={filterCollapsed ? "Expand Filter" : "Collapse Filter"}
            className="w-6 h-6 rounded-[6px] hover:bg-[#373737] flex items-center justify-center text-[#a6a6a6] hover:text-[#ebebeb] cursor-pointer"
          >
            {filterCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {!filterCollapsed && (
          <div className="flex-1 overflow-y-auto lk-scroll py-2 px-1.5 flex flex-col gap-0.5">
            {filters
              .filter((f) => f.enabled)
              .map((f) => {
                const isSelected = activeFilter === f.label;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFilter(f.label)}
                    className={`w-full px-2.5 py-1.5 rounded-[6px] text-left text-[13px] flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[rgba(76,136,255,0.16)] text-[#4c88ff] font-medium"
                        : "text-[#ebebeb]/85 hover:bg-[#292929]"
                    }`}
                  >
                    <span className="truncate">{f.label}</span>
                    {f.label === "Unread" && (
                      <span className="text-[11px] px-1.5 rounded-full bg-[#3370eb]/25 text-[#4c88ff]">
                        1
                      </span>
                    )}
                  </button>
                );
              })}

            <button
              type="button"
              onClick={() => setEditFilterOpen(true)}
              className="mt-2 px-2.5 py-1.5 rounded-[6px] text-left text-[12px] text-[#a6a6a6] hover:text-[#ebebeb] hover:bg-[#292929] flex items-center gap-1.5 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Edit filter</span>
            </button>
          </div>
        )}
      </div>

      {/* Chats List Column (#262626) */}
      <div className="w-[260px] sm:w-[285px] shrink-0 bg-[#262626] border-r border-white/10 flex flex-col">
        <div className="h-12 px-3 border-b border-white/8 flex items-center gap-2">
          <div className="flex-1 flex items-center gap-1.5 bg-[#373737] rounded-[6px] px-2.5 py-1.5 border border-transparent focus-within:border-[#4c88ff]">
            <Search className="w-3.5 h-3.5 text-[#a6a6a6] shrink-0" />
            <input
              type="text"
              value={chatSearch}
              onChange={(e) => setChatSearch(e.target.value)}
              placeholder="Search chats"
              className="bg-transparent text-[12.5px] text-[#ebebeb] placeholder-[#757575] outline-none w-full"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto lk-scroll p-1.5 space-y-0.5">
          {visibleThreads.map((thread) => {
            const isSelected = thread.id === selectedThreadId;
            return (
              <button
                key={thread.id}
                type="button"
                onClick={() => {
                  setSelectedThreadId(thread.id);
                  setThreads((prev) =>
                    prev.map((t) =>
                      t.id === thread.id ? { ...t, unreadCount: 0 } : t
                    )
                  );
                }}
                className={`w-full px-2.5 py-2.5 rounded-[8px] flex items-start gap-2.5 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[rgba(76,136,255,0.16)]"
                    : "hover:bg-[#2f2f2f]"
                }`}
              >
                {thread.iconSrc ? (
                  <img
                    src={thread.iconSrc}
                    alt={thread.name}
                    className="w-9 h-9 rounded-full object-cover shrink-0 bg-[#1a1a1a]"
                  />
                ) : (
                  <div
                    className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center text-[12px] font-semibold text-white ${thread.avatarBg}`}
                  >
                    {thread.avatarText}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-[13px] font-medium text-[#ebebeb] truncate">
                        {thread.name}
                      </span>
                      {thread.isBot && (
                        <span className="px-1 py-px rounded-[3px] bg-[#fcd456] text-[#1f2329] text-[9.5px] font-bold leading-none shrink-0">
                          BOT
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-[#757575] shrink-0">
                      {thread.time}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-1.5 mt-0.5">
                    <p className="text-[12px] text-[#a6a6a6] truncate">
                      {thread.subtitle}
                    </p>
                    {thread.unreadCount ? (
                      <span className="min-w-[16px] h-[16px] px-1 rounded-full bg-[#3370eb] text-white text-[10px] font-medium flex items-center justify-center shrink-0">
                        {thread.unreadCount}
                      </span>
                    ) : null}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Thread Area (#1a1a1a) */}
      <div className="flex-1 min-w-0 flex flex-col bg-[#1a1a1a]">
        {!activeThread ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center select-none">
            <LarkSparkleBrandSVG className="w-24 h-24 mb-3" />
            <h2 className="text-[16px] font-medium text-[#ebebeb]">
              Your every idea sparkles
            </h2>
            <p className="text-[13px] text-[#757575] mt-1 max-w-xs">
              Select a conversation on the left or start a chat with Lark Solution Consultant.
            </p>
            <button
              type="button"
              onClick={() => setSelectedThreadId("ai-consultant")}
              className="mt-4 px-3.5 py-1.5 rounded-[6px] bg-[#3370eb] hover:bg-[#2860d8] text-white text-[12.5px] font-medium cursor-pointer"
            >
              Open AI Solution Consultant
            </button>
          </div>
        ) : (
          <>
            {/* Thread Header (#222222) */}
            <header className="h-12 px-4 bg-[#222222] border-b border-white/10 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold text-white shrink-0 ${activeThread.avatarBg}`}
                >
                  {activeThread.avatarText}
                </div>
                <div className="flex items-center gap-1.5 min-w-0">
                  <h2 className="text-[14px] font-semibold text-[#ebebeb] truncate">
                    {activeThread.name}
                  </h2>
                  {activeThread.isBot && (
                    <span className="px-1.5 py-0.5 rounded-[3px] bg-[#fcd456] text-[#1f2329] text-[10px] font-bold leading-none">
                      BOT
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onNavigateScreen("prejoin")}
                  title="Start Video Meeting"
                  className="px-2.5 py-1.5 rounded-[6px] text-[12px] text-[#ebebeb] hover:bg-[#373737] flex items-center gap-1.5 cursor-pointer"
                >
                  <Video className="w-4 h-4 text-[#4c88ff]" />
                  <span className="hidden sm:inline">Meet</span>
                </button>
                <button
                  type="button"
                  onClick={() => onShowToast("Pinned messages (0)")}
                  title="Pinned messages"
                  className="p-1.5 rounded-[6px] text-[#a6a6a6] hover:text-[#ebebeb] hover:bg-[#373737] cursor-pointer"
                >
                  <Pin className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSettingsOpen((p) => !p)}
                  title="Chat Settings"
                  className={`p-1.5 rounded-[6px] transition-colors cursor-pointer ${
                    settingsOpen
                      ? "bg-[rgba(76,136,255,0.2)] text-[#4c88ff]"
                      : "text-[#a6a6a6] hover:text-[#ebebeb] hover:bg-[#373737]"
                  }`}
                >
                  <Settings className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Message Feed */}
            <div className="flex-1 overflow-y-auto lk-scroll p-5 space-y-4">
              {activeThread.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    msg.isMe ? "flex-row-reverse" : ""
                  }`}
                >
                  {msg.isMe ? (
                    <LarkAvatarCircle size="md" />
                  ) : (
                    <div
                      className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-[11px] font-semibold text-white ${activeThread.avatarBg}`}
                    >
                      {activeThread.avatarText}
                    </div>
                  )}

                  <div
                    className={`max-w-[620px] flex flex-col ${
                      msg.isMe ? "items-end" : "items-start"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[12px] font-medium text-[#a6a6a6]">
                        {msg.sender}
                      </span>
                      <span className="text-[11px] text-[#757575]">{msg.time}</span>
                    </div>

                    <div
                      className={`rounded-[10px] px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                        msg.isMe
                          ? "bg-[#3370eb] text-white"
                          : "bg-[#262626] border border-[#434343]/70 text-[#ebebeb]"
                      }`}
                    >
                      <p>{msg.content}</p>

                      {msg.cardTitle && (
                        <div className="mt-3 rounded-[8px] bg-[#1e1e1e] border border-[#434343] p-3">
                          <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[#ebebeb] mb-2">
                            <Sparkles className="w-4 h-4 text-[#4c88ff]" />
                            <span>{msg.cardTitle}</span>
                          </div>
                          <ul className="space-y-1.5 text-[12.5px] text-[#a6a6a6] list-disc pl-4">
                            {msg.cardBullets?.map((b) => (
                              <li key={b}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {msg.quickPrompts && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {msg.quickPrompts.map((prompt) => (
                            <button
                              key={prompt}
                              type="button"
                              onClick={() => handleSendMessage(prompt)}
                              className="px-2.5 py-1 rounded-[6px] bg-[#292929] hover:bg-[#373737] border border-[#434343] text-[12px] text-[#4c88ff] transition-colors cursor-pointer"
                            >
                              {prompt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Composer */}
            <div className="p-3 border-t border-white/10 bg-[#1e1e1e] shrink-0">
              <div className="rounded-[8px] bg-[#262626] border border-[#434343] focus-within:border-[#4c88ff] p-2.5">
                <textarea
                  rows={2}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder={`Send message to ${activeThread.name}`}
                  className="w-full bg-transparent text-[13px] text-[#ebebeb] placeholder-[#757575] resize-none outline-none"
                />
                <div className="flex items-center justify-between pt-1.5">
                  <div className="flex items-center gap-1 text-[#a6a6a6]">
                    <button
                      type="button"
                      onClick={() => onShowToast("Emoji picker")}
                      className="p-1.5 rounded hover:bg-[#373737] hover:text-[#ebebeb] cursor-pointer"
                      title="Emoji"
                    >
                      <Smile className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onShowToast("Attach file or Lark Doc")}
                      className="p-1.5 rounded hover:bg-[#373737] hover:text-[#ebebeb] cursor-pointer"
                      title="Attach"
                    >
                      <Paperclip className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSendMessage()}
                    disabled={!draft.trim()}
                    className="px-3 py-1 rounded-[6px] bg-[#3370eb] hover:bg-[#2860d8] disabled:opacity-40 text-white text-[12px] font-medium flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Chat Settings Right Drawer */}
      {settingsOpen && activeThread && (
        <aside className="w-[300px] shrink-0 bg-[#222222] border-l border-white/10 flex flex-col">
          <div className="h-12 px-4 border-b border-white/10 flex items-center justify-between">
            <h3 className="text-[14px] font-semibold">Settings</h3>
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="p-1 rounded hover:bg-[#373737] text-[#a6a6a6] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 space-y-4 overflow-y-auto lk-scroll text-[13px]">
            <div className="flex items-center gap-3 pb-3 border-b border-white/10">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-white ${activeThread.avatarBg}`}
              >
                {activeThread.avatarText}
              </div>
              <div className="min-w-0">
                <p className="font-semibold truncate">{activeThread.name}</p>
                <p className="text-[12px] text-[#a6a6a6]">Lark Workspace Bot & Thread</p>
              </div>
            </div>

            <div className="space-y-2.5">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="flex items-center gap-2 text-[#ebebeb]">
                  <Pin className="w-4 h-4 text-[#a6a6a6]" /> Pin to Top
                </span>
                <input
                  type="checkbox"
                  checked={pinChat}
                  onChange={() => setPinChat((p) => !p)}
                  className="accent-[#3370eb] w-4 h-4"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <span className="flex items-center gap-2 text-[#ebebeb]">
                  <BellOff className="w-4 h-4 text-[#a6a6a6]" /> Mute Notifications
                </span>
                <input
                  type="checkbox"
                  checked={muteNotifications}
                  onChange={() => setMuteNotifications((p) => !p)}
                  className="accent-[#3370eb] w-4 h-4"
                />
              </label>
            </div>

            <div className="pt-2 border-t border-white/10 space-y-1">
              <button
                type="button"
                onClick={() => onShowToast("Search chat history opened")}
                className="w-full py-2 px-2.5 rounded-[6px] hover:bg-[#292929] flex items-center gap-2 text-left cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#a6a6a6]" /> Search Chat History
              </button>
              <button
                type="button"
                onClick={() => onShowToast("No flagged messages yet")}
                className="w-full py-2 px-2.5 rounded-[6px] hover:bg-[#292929] flex items-center gap-2 text-left cursor-pointer"
              >
                <Flag className="w-4 h-4 text-[#a6a6a6]" /> Flagged Items
              </button>
              <button
                type="button"
                onClick={() => onShowToast("2 workspace participants")}
                className="w-full py-2 px-2.5 rounded-[6px] hover:bg-[#292929] flex items-center gap-2 text-left cursor-pointer"
              >
                <Users className="w-4 h-4 text-[#a6a6a6]" /> Members & Permissions
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Edit Filter Modal */}
      {editFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="w-full max-w-[420px] rounded-[12px] bg-[#292929] border border-[#434343] shadow-2xl overflow-hidden text-[#ebebeb]">
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold">Edit filter</h3>
              <button
                type="button"
                onClick={() => setEditFilterOpen(false)}
                className="p-1 rounded hover:bg-[#373737] text-[#a6a6a6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-2.5 max-h-[340px] overflow-y-auto lk-scroll">
              <p className="text-[12px] text-[#a6a6a6] mb-2">
                Select categories to display in your Messenger navigation sidebar:
              </p>
              {filters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  disabled={item.locked}
                  onClick={() => toggleFilterItem(item.id)}
                  className="w-full px-3 py-2 rounded-[8px] bg-[#222222] hover:bg-[#333333] disabled:opacity-70 flex items-center justify-between text-[13px] cursor-pointer"
                >
                  <span>{item.label}</span>
                  <span
                    className={`w-4 h-4 rounded-[4px] flex items-center justify-center border ${
                      item.enabled
                        ? "bg-[#3370eb] border-[#3370eb] text-white"
                        : "border-[#757575]"
                    }`}
                  >
                    {item.enabled && <Check className="w-3 h-3" />}
                  </span>
                </button>
              ))}
            </div>
            <div className="px-5 py-3 border-t border-white/10 flex justify-end gap-2 bg-[#242424]">
              <button
                type="button"
                onClick={() => setEditFilterOpen(false)}
                className="px-3.5 py-1.5 rounded-[6px] bg-[#3370eb] hover:bg-[#2860d8] text-white text-[13px] font-medium cursor-pointer"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
