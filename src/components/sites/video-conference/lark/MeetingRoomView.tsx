"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Camera,
  CameraOff,
  Check,
  ChevronUp,
  Copy,
  Info,
  LayoutGrid,
  Maximize2,
  MessageSquare,
  Mic,
  MicOff,
  MonitorUp,
  MoreHorizontal,
  PhoneOff,
  Send,
  Settings,
  Sliders,
  Smile,
  Sparkles,
  Users,
  Video,
  X,
} from "lucide-react";
import {
  LARK_ACTIVE_MEETING,
  LARK_VC_BACKGROUNDS,
  LARK_VC_DEFAULT_EMOJIS,
  LARK_VC_PARTICIPANTS,
  LARK_VC_QUICK_REACTIONS,
  LARK_VC_STICKERS,
  resolveVcLayoutFromScreen,
} from "./data";
import type {
  LarkScreen,
  LarkVcChatMessage,
  LarkVcLayoutMode,
  LarkVcSettingsTab,
} from "./types";
import { LarkAvatarCircle, LarkSignalBarsIcon } from "./icons";

interface FloatingBurst {
  id: number;
  label: string;
  imgSrc?: string;
}

interface MeetingRoomViewProps {
  screen: LarkScreen;
  onExitRoom: () => void;
  onShowToast: (msg: string) => void;
}

export function MeetingRoomView({
  screen,
  onExitRoom,
  onShowToast,
}: MeetingRoomViewProps) {
  const initialState = resolveVcLayoutFromScreen(screen);

  const [layoutMode, setLayoutMode] = useState<LarkVcLayoutMode>(initialState.mode);
  const [hideMyView, setHideMyView] = useState(false);
  const [hideMutedNonVideo, setHideMutedNonVideo] = useState(false);

  const [detailsOpen, setDetailsOpen] = useState(initialState.showDetails);
  const [networkOpen, setNetworkOpen] = useState(false);
  const [layoutOpen, setLayoutOpen] = useState(false);
  const [participantsOpen, setParticipantsOpen] = useState(initialState.showParticipants);
  const [chatOpen, setChatOpen] = useState(initialState.showChat);
  const [reactionsOpen, setReactionsOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [micPopoverOpen, setMicPopoverOpen] = useState(false);
  const [camPopoverOpen, setCamPopoverOpen] = useState(false);
  const [participantsPopoverOpen, setParticipantsPopoverOpen] = useState(false);

  const [settingsOpen, setSettingsOpen] = useState(initialState.showSettings);
  const [settingsTab, setSettingsTab] = useState<LarkVcSettingsTab>(initialState.settingsTab);

  // Settings General toggles
  const [voiceMode, setVoiceMode] = useState(false);
  const [optimizeVideoClips, setOptimizeVideoClips] = useState(false);
  const [seeSelfAsSpeaker, setSeeSelfAsSpeaker] = useState(false);
  const [hideReactions, setHideReactions] = useState(false);
  const [hideChatBubbles, setHideChatBubbles] = useState(false);

  // Device & Media state
  const [micMuted, setMicMuted] = useState(true);
  const [camOff, setCamOff] = useState(true);
  const [sharingScreen, setSharingScreen] = useState(false);
  const [selectedMic, setSelectedMic] = useState("Echo Show Microphone (Default)");
  const [selectedBgId, setSelectedBgId] = useState("none");
  const [elapsedSec, setElapsedSec] = useState(181); // 03:01 as captured

  // Chat & Bursts
  const [chatMessages, setChatMessages] = useState<LarkVcChatMessage[]>([]);
  const [chatDraft, setChatDraft] = useState("");
  const [bursts, setBursts] = useState<FloatingBurst[]>([]);
  const burstSeq = useRef(1);
  const chatSeq = useRef(1);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const closeAllPopovers = () => {
    setDetailsOpen(false);
    setNetworkOpen(false);
    setLayoutOpen(false);
    setReactionsOpen(false);
    setMoreMenuOpen(false);
    setMicPopoverOpen(false);
    setCamPopoverOpen(false);
    setParticipantsPopoverOpen(false);
  };

  const triggerBurst = (label: string, imgSrc?: string) => {
    if (hideReactions) return;
    burstSeq.current += 1;
    const id = burstSeq.current;
    setBursts((prev) => [...prev, { id, label, imgSrc }]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 2200);
  };

  const handleSendChat = () => {
    const trimmed = chatDraft.trim();
    if (!trimmed) return;
    chatSeq.current += 1;
    setChatMessages((prev) => [
      ...prev,
      {
        id: `c-${chatSeq.current}`,
        sender: "Millind Sinha (Me)",
        time: formatTimer(elapsedSec),
        text: trimmed,
      },
    ]);
    setChatDraft("");
  };

  const selectedBg = LARK_VC_BACKGROUNDS.find((bg) => bg.id === selectedBgId);

  const visibleParticipants = LARK_VC_PARTICIPANTS.filter((p) => {
    if (hideMyView && p.isMe) return false;
    const effectiveCamOff = p.isMe ? camOff : p.cameraOff;
    const effectiveMuted = p.isMe ? micMuted : p.muted;
    if (hideMutedNonVideo && effectiveMuted && effectiveCamOff) return false;
    return true;
  });

  return (
    <div className="h-screen w-full bg-[#0a0a0a] text-[#ebebeb] flex flex-col overflow-hidden select-none relative">
      {/* Top Bar (40px, #1a1a1a) */}
      <header className="h-10 shrink-0 bg-[#1a1a1a] px-3 flex items-center justify-between border-b border-white/6 relative z-30">
        {/* Left: Meeting Details + Timer + Signal */}
        <div className="flex items-center gap-3 relative">
          <button
            type="button"
            onClick={() => {
              const next = !detailsOpen;
              closeAllPopovers();
              setDetailsOpen(next);
            }}
            className={`h-[23px] px-2 rounded-[4px] text-[12px] flex items-center gap-1.5 transition-colors cursor-pointer ${
              detailsOpen
                ? "bg-[#373737] text-white"
                : "text-[#ebebeb]/90 hover:bg-[#292929]"
            }`}
          >
            <span>Meeting Details</span>
            <Info className="w-3 h-3 text-[#a6a6a6]" />
          </button>

          <span className="text-[12px] font-mono text-[#a6a6a6] tabular-nums">
            {formatTimer(elapsedSec)}
          </span>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                const next = !networkOpen;
                closeAllPopovers();
                setNetworkOpen(next);
              }}
              title="Show network details"
              className="p-1 rounded-[4px] hover:bg-[#292929] cursor-pointer"
            >
              <LarkSignalBarsIcon className="w-3.5 h-3.5" />
            </button>

            {networkOpen && (
              <div className="absolute left-0 top-8 w-64 rounded-[10px] bg-[#292929] border border-[#434343] shadow-2xl p-4 text-[12.5px] z-50">
                <p className="font-medium text-[#ebebeb] mb-2.5">
                  Internet connection: normal
                </p>
                <div className="space-y-1.5 text-[#a6a6a6]">
                  <div className="flex justify-between">
                    <span>Delay</span>
                    <span className="text-[#ebebeb] font-mono">133 ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Packet loss</span>
                    <span className="text-[#ebebeb] font-mono">↑ 0 % &nbsp; ↓ 0 %</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    closeAllPopovers();
                    setSettingsTab("stats");
                    setSettingsOpen(true);
                  }}
                  className="mt-3 text-[12px] text-[#4c88ff] hover:underline cursor-pointer"
                >
                  View more data
                </button>
              </div>
            )}
          </div>

          {/* Meeting Details Popover */}
          {detailsOpen && (
            <div className="absolute left-0 top-8 w-[340px] rounded-[10px] bg-[#292929] border border-[#434343] shadow-2xl p-4 text-[12.5px] z-50">
              <h3 className="text-[15px] font-semibold text-white mb-3">
                {LARK_ACTIVE_MEETING.title}
              </h3>
              <dl className="space-y-2.5 text-[#a6a6a6]">
                <div className="grid grid-cols-[100px_1fr] items-center">
                  <dt>Meeting ID</dt>
                  <dd className="text-[#ebebeb] font-mono flex items-center gap-2">
                    <span>{LARK_ACTIVE_MEETING.meetingNo}</span>
                    <button
                      type="button"
                      onClick={() => onShowToast("Copied Meeting ID: 279 856 839")}
                      className="text-[#a6a6a6] hover:text-white cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </dd>
                </div>
                <div className="grid grid-cols-[100px_1fr] items-center">
                  <dt>Organizer</dt>
                  <dd className="text-[#ebebeb] flex items-center gap-2">
                    <LarkAvatarCircle size="xs" />
                    <span>{LARK_ACTIVE_MEETING.organizer}</span>
                  </dd>
                </div>
                <div className="grid grid-cols-[100px_1fr] items-center">
                  <dt>Meeting link</dt>
                  <dd className="text-[#ebebeb] truncate flex items-center gap-1.5">
                    <span className="truncate">{LARK_ACTIVE_MEETING.joinUrl}</span>
                    <button
                      type="button"
                      onClick={() => onShowToast("Copied joining URL")}
                      className="text-[#a6a6a6] hover:text-white shrink-0 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </dd>
                </div>
                <div className="grid grid-cols-[100px_1fr] items-start">
                  <dt>Current plan</dt>
                  <dd className="text-[#ebebeb] leading-snug">
                    Time limit: 24 hours. Participant limit: 2 people
                  </dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => onShowToast("Copied joining info to clipboard")}
                className="mt-4 h-8 px-3 rounded-[6px] border border-[#434343] hover:bg-[#373737] text-[#ebebeb] text-[12px] cursor-pointer"
              >
                Copy joining info
              </button>
            </div>
          )}
        </div>

        {/* Right: Layout Switcher + Fullscreen */}
        <div className="flex items-center gap-2 relative">
          <button
            type="button"
            onClick={() => {
              const next = !layoutOpen;
              closeAllPopovers();
              setLayoutOpen(next);
            }}
            className={`h-[24px] px-2.5 rounded-[4px] text-[12px] flex items-center gap-1.5 cursor-pointer ${
              layoutOpen ? "bg-[#373737] text-white" : "text-[#ebebeb]/90 hover:bg-[#292929]"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Layout</span>
          </button>

          <button
            type="button"
            onClick={() => onShowToast("Toggled fullscreen preview")}
            title="Fullscreen"
            className="p-1.5 rounded-[4px] text-[#a6a6a6] hover:text-white hover:bg-[#292929] cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>

          {layoutOpen && (
            <div className="absolute right-0 top-8 w-[240px] rounded-[10px] bg-[#292929] border border-[#434343] shadow-2xl p-3.5 z-50 text-[12px]">
              <div className="grid grid-cols-3 gap-2 pb-3 border-b border-white/10">
                {(
                  [
                    { id: "gallery", label: "Gallery" },
                    { id: "side", label: "Side thumbnail" },
                    { id: "speaker", label: "Speaker" },
                  ] as const
                ).map((item) => {
                  const active = layoutMode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLayoutMode(item.id)}
                      className="flex flex-col items-center gap-1.5 cursor-pointer"
                    >
                      <div
                        className={`w-full h-11 rounded-[6px] border p-1 flex gap-0.5 ${
                          active
                            ? "border-[#4c88ff] bg-[#3370eb]/15"
                            : "border-[#434343] bg-[#373737]/50 hover:border-[#757575]"
                        }`}
                      >
                        {item.id === "gallery" && (
                          <div className="grid grid-cols-2 gap-0.5 w-full h-full">
                            <span className="bg-white/20 rounded-[2px]" />
                            <span className="bg-white/20 rounded-[2px]" />
                            <span className="bg-white/20 rounded-[2px]" />
                            <span className="bg-white/20 rounded-[2px]" />
                          </div>
                        )}
                        {item.id === "side" && (
                          <>
                            <span className="flex-1 bg-white/20 rounded-[2px]" />
                            <div className="w-3 flex flex-col gap-0.5">
                              <span className="flex-1 bg-white/20 rounded-[1px]" />
                              <span className="flex-1 bg-white/20 rounded-[1px]" />
                            </div>
                          </>
                        )}
                        {item.id === "speaker" && (
                          <span className="w-full h-full bg-white/20 rounded-[2px]" />
                        )}
                      </div>
                      <span className={active ? "text-[#4c88ff] font-medium" : "text-[#a6a6a6]"}>
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 space-y-2.5 text-[#ebebeb]">
                <label className="flex items-center justify-between cursor-pointer">
                  <span>Hide my view</span>
                  <input
                    type="checkbox"
                    checked={hideMyView}
                    onChange={() => setHideMyView((p) => !p)}
                    className="accent-[#3370eb] w-4 h-4"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer gap-2">
                  <span>Hide Muted Non-video Participants</span>
                  <input
                    type="checkbox"
                    checked={hideMutedNonVideo}
                    onChange={() => setHideMutedNonVideo((p) => !p)}
                    className="accent-[#3370eb] w-4 h-4 shrink-0"
                  />
                </label>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content Stage + Optional 400px Sidebars */}
      <div className="flex-1 min-h-0 flex gap-2 p-2 bg-[#0a0a0a] relative overflow-hidden">
        {/* Video Tiles Stage */}
        <main className="flex-1 min-w-0 relative flex flex-col justify-center">
          {sharingScreen && (
            <div className="mb-2 px-3 py-1.5 rounded-[8px] bg-[#1f3b22] border border-[#51ba43]/40 text-[#b7f3ab] text-[12.5px] flex items-center justify-between">
              <span>You are sharing your screen · Workspace Window</span>
              <button
                type="button"
                onClick={() => setSharingScreen(false)}
                className="px-2 py-0.5 rounded bg-[#d14642] text-white text-[11.5px] cursor-pointer"
              >
                Stop sharing
              </button>
            </div>
          )}

          {visibleParticipants.length === 0 ? (
            <div className="flex-1 rounded-[10px] bg-[#1f1f1f] flex flex-col items-center justify-center text-[#a6a6a6] gap-2">
              <Users className="w-8 h-8 opacity-60" />
              <p className="text-[13.5px]">All non-video participants are hidden</p>
              <button
                type="button"
                onClick={() => {
                  setHideMyView(false);
                  setHideMutedNonVideo(false);
                }}
                className="px-3 py-1 rounded-[6px] bg-[#292929] hover:bg-[#373737] text-[#4c88ff] text-[12px] cursor-pointer"
              >
                Reset view filters
              </button>
            </div>
          ) : (
            <div
              className={`flex-1 min-h-0 grid gap-2 ${
                layoutMode === "speaker" || visibleParticipants.length === 1
                  ? "grid-cols-1"
                  : layoutMode === "side"
                    ? "grid-cols-[1fr_220px]"
                    : "grid-cols-1 sm:grid-cols-2"
              }`}
            >
              {visibleParticipants.map((p) => {
                const isMuted = p.isMe ? micMuted : p.muted;
                const isCamOff = p.isMe ? camOff : p.cameraOff;

                return (
                  <div
                    key={p.id}
                    className="relative rounded-[10px] bg-[#242424] overflow-hidden flex items-center justify-center border border-white/4"
                  >
                    {!isCamOff ? (
                      <div className="w-full h-full relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#233252] via-[#1b2234] to-[#12161f]">
                        {selectedBg?.imgSrc && (
                          <img
                            src={selectedBg.imgSrc}
                            alt={selectedBg.label}
                            className={`absolute inset-0 w-full h-full object-cover ${
                              selectedBg.type === "blur" ? "blur-sm scale-105 opacity-75" : ""
                            }`}
                          />
                        )}
                        <div className="relative z-10 flex flex-col items-center gap-2">
                          <LarkAvatarCircle size="xl" className="ring-4 ring-white/20 shadow-2xl" />
                          <span className="px-2.5 py-0.5 rounded-full bg-black/50 text-[11px] text-[#ebebeb]">
                            Simulated Studio Camera Preview
                          </span>
                        </div>
                      </div>
                    ) : (
                      <LarkAvatarCircle size="xl" />
                    )}

                    {/* Bottom-Left Nameplate Pill */}
                    <div className="absolute left-3 bottom-3 px-2 py-1 rounded-[5px] bg-[#141414]/85 backdrop-blur-sm flex items-center gap-1.5 text-[12px] text-[#ebebeb]">
                      {isMuted ? (
                        <MicOff className="w-3.5 h-3.5 text-[#d14642]" />
                      ) : (
                        <Mic className="w-3.5 h-3.5 text-[#51ba43]" />
                      )}
                      <span>{p.name}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Floating Burst Reactions */}
          <div className="pointer-events-none fixed left-8 bottom-20 z-40 flex flex-col gap-2">
            {bursts.map((b) => (
              <div
                key={b.id}
                className="lk-reaction-float flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#292929]/90 border border-white/15 shadow-lg text-[14px] font-semibold text-white"
              >
                {b.imgSrc && (
                  <img src={b.imgSrc} alt={b.label} className="w-5 h-5 object-contain" />
                )}
                <span>{b.label}</span>
              </div>
            ))}
          </div>
        </main>

        {/* Right Sidebars (400px: Participants / Chat) */}
        {(participantsOpen || chatOpen) && (
          <aside className="w-[340px] lg:w-[400px] shrink-0 rounded-[10px] bg-[#1f1f1f] border border-white/8 flex flex-col overflow-hidden">
            {participantsOpen ? (
              <>
                <div className="h-11 px-4 border-b border-white/8 flex items-center justify-between">
                  <h2 className="text-[14px] font-medium text-[#ebebeb]">
                    Participants ({visibleParticipants.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => setParticipantsOpen(false)}
                    className="p-1 rounded hover:bg-[#373737] text-[#a6a6a6] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto lk-scroll p-3 space-y-2">
                  {LARK_VC_PARTICIPANTS.map((p) => {
                    const isMuted = p.isMe ? micMuted : p.muted;
                    const isCamOff = p.isMe ? camOff : p.cameraOff;
                    return (
                      <div
                        key={p.id}
                        className="px-2.5 py-2 rounded-[8px] hover:bg-[#292929] flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <LarkAvatarCircle size="sm" />
                          <div className="min-w-0">
                            <p className="text-[13px] text-[#ebebeb] truncate">
                              {p.name}
                            </p>
                            {p.isHost && (
                              <span className="inline-block mt-0.5 px-1.5 py-px rounded-[3px] bg-[#757575]/85 text-[#ebebeb] text-[10px] leading-tight">
                                Host
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {isMuted ? (
                            <MicOff className="w-4 h-4 text-[#d14642]" />
                          ) : (
                            <Mic className="w-4 h-4 text-[#51ba43]" />
                          )}
                          {isCamOff ? (
                            <CameraOff className="w-4 h-4 text-[#d14642]" />
                          ) : (
                            <Camera className="w-4 h-4 text-[#51ba43]" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                <div className="h-11 px-4 border-b border-white/8 flex items-center justify-between">
                  <h2 className="text-[14px] font-medium text-[#ebebeb]">
                    {LARK_ACTIVE_MEETING.title}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setChatOpen(false)}
                    className="p-1 rounded hover:bg-[#373737] text-[#a6a6a6] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto lk-scroll p-4 space-y-3">
                  {chatMessages.length === 0 ? (
                    <p className="text-[12.5px] text-[#757575] text-center mt-10">
                      Messages sent here are visible to everyone in the meeting.
                    </p>
                  ) : (
                    chatMessages.map((msg) => (
                      <div key={msg.id} className="space-y-1">
                        <div className="flex items-center gap-2 text-[11.5px] text-[#a6a6a6]">
                          <span>{msg.sender}</span>
                          <span>{msg.time}</span>
                        </div>
                        <div className="rounded-[8px] bg-[rgba(235,235,235,0.08)] px-3 py-2 text-[13px] text-[#ebebeb]">
                          {msg.text}
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <div className="p-3 border-t border-white/8">
                  <div className="flex items-center gap-2 rounded-[6px] border border-[#3370eb]/70 bg-[#141414] px-3 py-1.5">
                    <input
                      type="text"
                      value={chatDraft}
                      onChange={(e) => setChatDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSendChat();
                      }}
                      placeholder="Send messages to Millind Meet"
                      className="flex-1 bg-transparent text-[13px] text-[#ebebeb] placeholder-[#757575] outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleSendChat}
                      className="text-[#4c88ff] hover:text-white cursor-pointer"
                      aria-label="Send meeting message"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </aside>
        )}
      </div>

      {/* Bottom 3-Zone Control Bar */}
      <footer className="h-[52px] shrink-0 bg-[#141414] border-t border-white/6 px-3 sm:px-4 flex items-center justify-between relative z-30">
        {/* Left: Quick Reactions + Reactions Popover + Chat */}
        <div className="flex items-center gap-2 relative">
          <div className="hidden sm:flex items-center h-8 rounded-[6px] bg-[#292929] px-1.5 gap-1">
            {LARK_VC_QUICK_REACTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => triggerBurst(item.display)}
                className={`px-1.5 h-6 rounded-[4px] hover:bg-[#373737] text-[12.5px] font-bold cursor-pointer ${
                  item.isTextBadge ? "text-[#f0883e]" : ""
                }`}
              >
                {item.display}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                const next = !reactionsOpen;
                closeAllPopovers();
                setReactionsOpen(next);
              }}
              aria-label="Open reactions picker"
              className="p-1 rounded-[4px] hover:bg-[#373737] text-[#a6a6a6] hover:text-white cursor-pointer"
            >
              <Smile className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              closeAllPopovers();
              setParticipantsOpen(false);
              setChatOpen((p) => !p);
            }}
            aria-label="Toggle chat panel"
            className={`w-8 h-8 rounded-[6px] flex items-center justify-center transition-colors cursor-pointer ${
              chatOpen
                ? "bg-[#3370eb] text-white"
                : "bg-[#292929] hover:bg-[#373737] text-[#ebebeb]"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
          </button>

          {/* Reactions Picker Popover */}
          {reactionsOpen && (
            <div className="absolute left-0 bottom-11 w-[320px] rounded-[10px] bg-[#292929] border border-[#434343] shadow-2xl overflow-hidden z-50">
              <div className="px-3.5 py-2.5 border-b border-white/8 flex items-center justify-between text-[12px] text-[#a6a6a6]">
                <span>Click reactions quickly to trigger a burst effect.</span>
                <button
                  type="button"
                  onClick={() => setReactionsOpen(false)}
                  className="text-[#a6a6a6] hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="p-3 space-y-3">
                <div>
                  <p className="text-[11.5px] text-[#a6a6a6] mb-1.5">Default emojis</p>
                  <div className="grid grid-cols-7 gap-1.5">
                    {LARK_VC_DEFAULT_EMOJIS.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => triggerBurst(em)}
                        className="h-8 rounded-[6px] hover:bg-[#373737] flex items-center justify-center text-[15px] font-bold text-[#f0883e] cursor-pointer"
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="pt-2 border-t border-white/10 grid grid-cols-2 gap-1.5">
                  {LARK_VC_STICKERS.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => triggerBurst(st.label, st.imgSrc)}
                      className="px-2 py-1.5 rounded-[6px] hover:bg-[#373737] flex items-center gap-1.5 text-[12px] cursor-pointer"
                      style={{ color: st.accentColor }}
                    >
                      <img
                        src={st.imgSrc}
                        alt={st.label}
                        className="w-4 h-4 object-contain"
                      />
                      <span className="truncate font-medium">{st.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Center: Mic^, Camera^, Share, Participants^, Hangup */}
        <div className="flex items-center gap-2 relative">
          {/* Mic + ^ */}
          <div className="relative flex items-center h-8 rounded-[6px] bg-[#292929] border border-white/5">
            <button
              type="button"
              onClick={() => setMicMuted((p) => !p)}
              className="h-full px-2.5 flex items-center gap-1.5 hover:bg-[#373737] rounded-l-[6px] text-[12.5px] cursor-pointer"
            >
              {micMuted ? (
                <MicOff className="w-3.5 h-3.5 text-[#d14642]" />
              ) : (
                <Mic className="w-3.5 h-3.5 text-[#51ba43]" />
              )}
              <span className="hidden md:inline">Mic</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !micPopoverOpen;
                closeAllPopovers();
                setMicPopoverOpen(next);
              }}
              aria-label="Audio settings"
              className="h-full px-1.5 border-l border-white/10 hover:bg-[#373737] rounded-r-[6px] text-[#a6a6a6] cursor-pointer"
            >
              <ChevronUp className="w-3 h-3" />
            </button>

            {micPopoverOpen && (
              <div className="absolute left-0 bottom-11 w-64 rounded-[10px] bg-[#292929] border border-[#434343] shadow-2xl p-2 text-[12.5px] z-50">
                <p className="px-2 py-1 text-[11px] text-[#757575] uppercase">Microphone</p>
                {[
                  "Echo Show Microphone (Default)",
                  "Communications - Realtek Audio",
                ].map((dev) => (
                  <button
                    key={dev}
                    type="button"
                    onClick={() => {
                      setSelectedMic(dev);
                      setMicPopoverOpen(false);
                    }}
                    className="w-full px-2 py-1.5 rounded-[6px] hover:bg-[#373737] flex items-center justify-between text-left cursor-pointer"
                  >
                    <span className="truncate">{dev}</span>
                    {selectedMic === dev && <Check className="w-3.5 h-3.5 text-[#4c88ff]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Camera + ^ */}
          <div className="relative flex items-center h-8 rounded-[6px] bg-[#292929] border border-white/5">
            <button
              type="button"
              onClick={() => setCamOff((p) => !p)}
              className="h-full px-2.5 flex items-center gap-1.5 hover:bg-[#373737] rounded-l-[6px] text-[12.5px] cursor-pointer"
            >
              {camOff ? (
                <CameraOff className="w-3.5 h-3.5 text-[#d14642]" />
              ) : (
                <Camera className="w-3.5 h-3.5 text-[#51ba43]" />
              )}
              <span className="hidden md:inline">Camera</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !camPopoverOpen;
                closeAllPopovers();
                setCamPopoverOpen(next);
              }}
              aria-label="Camera settings"
              className="h-full px-1.5 border-l border-white/10 hover:bg-[#373737] rounded-r-[6px] text-[#a6a6a6] cursor-pointer"
            >
              <ChevronUp className="w-3 h-3" />
            </button>

            {camPopoverOpen && (
              <div className="absolute left-0 bottom-11 w-56 rounded-[10px] bg-[#292929] border border-[#434343] shadow-2xl p-2 text-[12.5px] z-50">
                <p className="px-2 py-1 text-[11px] text-[#757575] uppercase">Camera</p>
                <div className="px-2 py-1.5 rounded-[6px] bg-[#373737]/70 flex items-center justify-between">
                  <span>Integrated Webcam</span>
                  <Check className="w-3.5 h-3.5 text-[#4c88ff]" />
                </div>
                <div className="h-px bg-white/10 my-1.5" />
                <button
                  type="button"
                  onClick={() => {
                    closeAllPopovers();
                    setSettingsTab("effects");
                    setSettingsOpen(true);
                  }}
                  className="w-full px-2 py-1.5 rounded-[6px] hover:bg-[#373737] flex items-center justify-between cursor-pointer"
                >
                  <span>Effects</span>
                  <span className="px-1.5 py-px rounded bg-[#373737] text-[10px] text-[#a6a6a6]">
                    Beta
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Share */}
          <button
            type="button"
            onClick={() => setSharingScreen((p) => !p)}
            className={`h-8 px-2.5 rounded-[6px] flex items-center gap-1.5 text-[12.5px] transition-colors cursor-pointer ${
              sharingScreen
                ? "bg-[#51ba43] text-[#0a0a0a] font-medium"
                : "bg-[#292929] hover:bg-[#373737] text-[#ebebeb]"
            }`}
          >
            <MonitorUp className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Share</span>
          </button>

          {/* Participants 2 + ^ */}
          <div className="relative flex items-center h-8 rounded-[6px] bg-[#292929] border border-white/5">
            <button
              type="button"
              onClick={() => {
                closeAllPopovers();
                setChatOpen(false);
                setParticipantsOpen((p) => !p);
              }}
              className={`h-full px-2.5 flex items-center gap-1.5 rounded-l-[6px] text-[12.5px] cursor-pointer ${
                participantsOpen ? "bg-[#3370eb] text-white" : "hover:bg-[#373737]"
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>{visibleParticipants.length}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !participantsPopoverOpen;
                closeAllPopovers();
                setParticipantsPopoverOpen(next);
              }}
              aria-label="Invite options"
              className="h-full px-1.5 border-l border-white/10 hover:bg-[#373737] rounded-r-[6px] text-[#a6a6a6] cursor-pointer"
            >
              <ChevronUp className="w-3 h-3" />
            </button>

            {participantsPopoverOpen && (
              <div className="absolute right-0 bottom-11 w-44 rounded-[8px] bg-[#292929] border border-[#434343] shadow-2xl p-1.5 z-50">
                <button
                  type="button"
                  onClick={() => {
                    closeAllPopovers();
                    onShowToast("Copied joining info to clipboard");
                  }}
                  className="w-full px-2.5 py-1.5 rounded-[6px] hover:bg-[#373737] text-left text-[12.5px] cursor-pointer"
                >
                  Copy joining info
                </button>
              </div>
            )}
          </div>

          {/* Hangup (#d14642) */}
          <button
            type="button"
            onClick={onExitRoom}
            aria-label="Leave meeting"
            className="h-8 w-10 rounded-[6px] bg-[#d14642] hover:bg-[#ba3834] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <PhoneOff className="w-4 h-4" />
          </button>
        </div>

        {/* Right: More (...) */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              const next = !moreMenuOpen;
              closeAllPopovers();
              setMoreMenuOpen(next);
            }}
            aria-label="More meeting actions"
            className="w-8 h-8 rounded-[6px] bg-[#292929] hover:bg-[#373737] flex items-center justify-center text-[#ebebeb] cursor-pointer"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>

          {moreMenuOpen && (
            <div className="absolute right-0 bottom-11 w-44 rounded-[8px] bg-[#292929] border border-[#434343] shadow-2xl p-1.5 text-[13px] z-50">
              <button
                type="button"
                onClick={() => {
                  closeAllPopovers();
                  setSettingsTab("effects");
                  setSettingsOpen(true);
                }}
                className="w-full px-2.5 py-2 rounded-[6px] hover:bg-[#373737] flex items-center justify-between cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#a6a6a6]" /> Effects
                </span>
                <span className="px-1.5 py-px rounded bg-[#373737] text-[10px] text-[#a6a6a6]">
                  Beta
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  closeAllPopovers();
                  setSettingsTab("general");
                  setSettingsOpen(true);
                }}
                className="w-full px-2.5 py-2 rounded-[6px] hover:bg-[#373737] flex items-center gap-2 cursor-pointer"
              >
                <Settings className="w-4 h-4 text-[#a6a6a6]" />
                <span>Settings</span>
              </button>
            </div>
          )}
        </div>
      </footer>

      {/* VC Settings Modal (General / Effects / Call Statistics) */}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div className="w-full max-w-[660px] h-[520px] rounded-[12px] bg-[#222222] border border-[#434343] shadow-2xl flex flex-col overflow-hidden text-[#ebebeb]">
            <div className="h-12 px-5 border-b border-white/10 flex items-center justify-between shrink-0">
              <h2 className="text-[15px] font-semibold">Settings</h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="p-1 rounded hover:bg-[#373737] text-[#a6a6a6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 min-h-0 flex">
              {/* Left Settings Tabs */}
              <nav className="w-[168px] shrink-0 border-r border-white/10 p-2.5 space-y-1">
                {(
                  [
                    { id: "general", label: "General", icon: Settings },
                    { id: "effects", label: "Effects", icon: Sparkles, beta: true },
                    { id: "stats", label: "Call Statistics", icon: Sliders },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = settingsTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSettingsTab(tab.id)}
                      className={`w-full px-3 py-2 rounded-[6px] flex items-center justify-between text-[13px] cursor-pointer ${
                        active
                          ? "bg-[rgba(76,136,255,0.18)] text-[#4c88ff] font-medium"
                          : "text-[#ebebeb]/85 hover:bg-[#292929]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="w-4 h-4" />
                        <span>{tab.label}</span>
                      </span>
                      {"beta" in tab && tab.beta && (
                        <span className="px-1 py-px rounded bg-[#373737] text-[9.5px] text-[#a6a6a6]">
                          Beta
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Right Content */}
              <div className="flex-1 overflow-y-auto lk-scroll p-6 text-[13px]">
                {settingsTab === "general" && (
                  <div className="space-y-5">
                    <div>
                      <p className="font-semibold mb-2">Operating mode</p>
                      <label className="flex items-center gap-2.5 text-[#a6a6a6] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={voiceMode}
                          onChange={() => setVoiceMode((p) => !p)}
                          className="accent-[#3370eb] w-4 h-4"
                        />
                        <span>Voice mode</span>
                      </label>
                    </div>
                    <div>
                      <p className="font-semibold mb-2">Share Screen</p>
                      <label className="flex items-center gap-2.5 text-[#a6a6a6] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={optimizeVideoClips}
                          onChange={() => setOptimizeVideoClips((p) => !p)}
                          className="accent-[#3370eb] w-4 h-4"
                        />
                        <span>Optimize for video clips</span>
                      </label>
                    </div>
                    <div>
                      <p className="font-semibold mb-2">Layout settings</p>
                      <label className="flex items-center gap-2.5 text-[#a6a6a6] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={seeSelfAsSpeaker}
                          onChange={() => setSeeSelfAsSpeaker((p) => !p)}
                          className="accent-[#3370eb] w-4 h-4"
                        />
                        <span>See myself as the active speaker while speaking</span>
                      </label>
                    </div>
                    <div>
                      <p className="font-semibold mb-2">Reactions</p>
                      <label className="flex items-center gap-2.5 text-[#a6a6a6] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={hideReactions}
                          onChange={() => setHideReactions((p) => !p)}
                          className="accent-[#3370eb] w-4 h-4"
                        />
                        <span>Hide reactions</span>
                      </label>
                    </div>
                    <div>
                      <p className="font-semibold mb-2">Chats</p>
                      <label className="flex items-center gap-2.5 text-[#a6a6a6] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={hideChatBubbles}
                          onChange={() => setHideChatBubbles((p) => !p)}
                          className="accent-[#3370eb] w-4 h-4"
                        />
                        <span>Hide chat bubbles</span>
                      </label>
                    </div>
                  </div>
                )}

                {settingsTab === "effects" && (
                  <div className="space-y-4">
                    {/* Simulated Clean Studio Preview */}
                    <div className="w-full aspect-video rounded-[8px] overflow-hidden relative bg-gradient-to-br from-[#233252] via-[#1c2436] to-[#11151d] border border-[#434343] flex items-center justify-center">
                      {selectedBg?.imgSrc && (
                        <img
                          src={selectedBg.imgSrc}
                          alt={selectedBg.label}
                          className={`absolute inset-0 w-full h-full object-cover ${
                            selectedBg.type === "blur" ? "blur-sm scale-105 opacity-80" : ""
                          }`}
                        />
                      )}
                      <div className="relative z-10 flex flex-col items-center gap-1.5">
                        <LarkAvatarCircle size="lg" className="ring-2 ring-white/30" />
                        <span className="px-2 py-0.5 rounded bg-black/55 text-[11px] text-[#ebebeb]">
                          Background: {selectedBg?.label ?? "None"}
                        </span>
                      </div>
                    </div>

                    {/* Virtual Background Grid */}
                    <div className="grid grid-cols-4 gap-2">
                      {LARK_VC_BACKGROUNDS.map((bg) => {
                        const active = selectedBgId === bg.id;
                        return (
                          <button
                            key={bg.id}
                            type="button"
                            onClick={() => setSelectedBgId(bg.id)}
                            title={bg.label}
                            className={`aspect-[16/10] rounded-[6px] overflow-hidden border-2 relative bg-[#292929] flex items-center justify-center cursor-pointer ${
                              active ? "border-[#3370eb]" : "border-transparent hover:border-[#757575]"
                            }`}
                          >
                            {bg.type === "none" ? (
                              <span className="text-[11px] text-[#a6a6a6]">None</span>
                            ) : (
                              <img
                                src={bg.imgSrc}
                                alt={bg.label}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {settingsTab === "stats" && (
                  <div className="space-y-3">
                    <div className="rounded-[8px] border border-[#434343]/70 bg-[#1c1c1c] p-3.5">
                      <p className="text-[12px] font-semibold mb-2.5">Network connection</p>
                      <div className="grid grid-cols-4 gap-3 text-[12px]">
                        <div>
                          <p className="text-[#a6a6a6]">Bandwidth</p>
                          <p className="font-mono mt-1">↑ 0 kbps</p>
                          <p className="font-mono">↓ 0 kbps</p>
                        </div>
                        <div>
                          <p className="text-[#a6a6a6]">Packet loss</p>
                          <p className="font-mono mt-1">↑ 0 %</p>
                          <p className="font-mono">↓ 0 %</p>
                        </div>
                        <div>
                          <p className="text-[#a6a6a6]">Jitter</p>
                          <p className="font-mono mt-1">↑ 0 ms</p>
                          <p className="font-mono">↓ 0 ms</p>
                        </div>
                        <div>
                          <p className="text-[#a6a6a6]">Delay</p>
                          <p className="font-mono mt-1">123 ms</p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-[8px] border border-[#434343]/70 bg-[#1c1c1c] p-3.5">
                      <p className="text-[12px] font-semibold mb-2">Audio & Video Codecs</p>
                      <div className="grid grid-cols-3 gap-3 text-[12px] text-[#a6a6a6]">
                        <div>
                          <p>Microphone</p>
                          <p className="text-[#ebebeb] mt-0.5 truncate">{selectedMic}</p>
                        </div>
                        <div>
                          <p>Resolution</p>
                          <p className="text-[#ebebeb] mt-0.5 font-mono">720p HD</p>
                        </div>
                        <div>
                          <p>Framerate</p>
                          <p className="text-[#ebebeb] mt-0.5 font-mono">30 fps</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
