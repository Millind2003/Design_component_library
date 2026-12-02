"use client";

import React, { useRef, useState } from "react";
import {
  Camera,
  CameraOff,
  Captions,
  ChevronUp,
  Copy,
  Hand,
  Heart,
  Info,
  LayoutGrid,
  MessageSquare,
  Mic,
  MicOff,
  MonitorUp,
  MoreHorizontal,
  NotebookPen,
  Send,
  Shield,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { ZOOM_USER } from "./data";
import { ZoomAiSparkleIcon, ZoomUserAvatar } from "./icons";
import type { ZoomScreen } from "./types";

interface FloatingReaction {
  id: number;
  label: string;
}

interface MeetingRoomViewProps {
  initialScreen: ZoomScreen;
  onEndMeeting: () => void;
  onShowToast: (msg: string) => void;
}

export function MeetingRoomView({
  initialScreen,
  onEndMeeting,
  onShowToast,
}: MeetingRoomViewProps) {
  const [micMuted, setMicMuted] = useState(true);
  const [camOff, setCamOff] = useState(true);
  const [sharing, setSharing] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(false);

  // Panels & Popovers
  const [infoOpen, setInfoOpen] = useState(false);
  const [participantsOpen, setParticipantsOpen] = useState(
    initialScreen === "room-participants"
  );
  const [chatOpen, setChatOpen] = useState(initialScreen === "room-chat");
  const [hostToolsOpen, setHostToolsOpen] = useState(
    initialScreen === "room-host-tools"
  );
  const [zoomAiOpen, setZoomAiOpen] = useState(false);
  const [reactOpen, setReactOpen] = useState(false);
  const [audioMenuOpen, setAudioMenuOpen] = useState(false);
  const [videoMenuOpen, setVideoMenuOpen] = useState(false);
  const [captionsModalOpen, setCaptionsModalOpen] = useState(false);
  const [endConfirmOpen, setEndConfirmOpen] = useState(false);
  const [roomSettingsOpen, setRoomSettingsOpen] = useState(
    initialScreen === "room-settings"
  );
  const [settingsTab, setSettingsTab] = useState<
    "General" | "Video" | "Audio" | "Background" | "Statistics" | "About"
  >("Audio");
  const [selectedBg, setSelectedBg] = useState("None");

  // Host Tools Toggles
  const [waitingRoom, setWaitingRoom] = useState(false);
  const [lockMeeting, setLockMeeting] = useState(false);
  const [allowUnmuteSelf, setAllowUnmuteSelf] = useState(true);
  const [allowStartVideo, setAllowStartVideo] = useState(true);
  const [allowChat, setAllowChat] = useState(true);

  // Chat & Bursts
  const [chatTipVisible, setChatTipVisible] = useState(true);
  const [chatDraft, setChatDraft] = useState("");
  const [chatMessages, setChatMessages] = useState<
    { id: string; sender: string; time: string; text: string }[]
  >([]);
  const [bursts, setBursts] = useState<FloatingReaction[]>([]);
  const seq = useRef(1);

  const closeMenus = () => {
    setInfoOpen(false);
    setReactOpen(false);
    setAudioMenuOpen(false);
    setVideoMenuOpen(false);
    setEndConfirmOpen(false);
  };

  const triggerReaction = (label: string) => {
    seq.current += 1;
    const id = seq.current;
    setBursts((prev) => [...prev, { id, label }]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 2100);
  };

  const handleSendChat = () => {
    const clean = chatDraft.trim();
    if (!clean) return;
    seq.current += 1;
    setChatMessages((prev) => [
      ...prev,
      { id: `rc-${seq.current}`, sender: `${ZOOM_USER.name} (Me)`, time: "5:04 PM", text: clean },
    ]);
    setChatDraft("");
  };

  return (
    <div className="h-screen w-full bg-[#131314] text-[#ffffff] flex flex-col overflow-hidden select-none relative">
      {/* Top Overlay Header Bar */}
      <header className="h-11 px-3 flex items-center justify-between bg-[#131314] shrink-0 relative z-30">
        <div className="flex items-center gap-2 relative">
          <button
            type="button"
            onClick={() => {
              const next = !infoOpen;
              closeMenus();
              setInfoOpen(next);
            }}
            className="h-7 px-2.5 rounded-full bg-[#222327] hover:bg-[#2d2e33] flex items-center gap-2 text-[12.5px] font-medium cursor-pointer"
          >
            <Info className="w-3.5 h-3.5 text-[#a1a7b3]" />
            <span>{ZOOM_USER.name}&apos;s Zoom Meeting</span>
          </button>

          {infoOpen && (
            <div className="absolute left-0 top-9 w-[330px] rounded-[12px] bg-[#222327] border border-white/12 shadow-2xl p-4 text-[12.5px] z-50 space-y-2.5">
              <p className="font-semibold text-[14px]">
                {ZOOM_USER.name}&apos;s Zoom Meeting
              </p>
              <div className="grid grid-cols-[100px_1fr] gap-y-1.5 text-[#a1a7b3]">
                <span>Meeting ID</span>
                <span className="text-white font-mono">{ZOOM_USER.instantMeetingId}</span>
                <span>Host</span>
                <span className="text-white">{ZOOM_USER.name}</span>
                <span>Passcode</span>
                <span className="text-white font-mono">{ZOOM_USER.passcode}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setInfoOpen(false);
                  onShowToast(`Copied link: ${ZOOM_USER.instantMeetingUrl}`);
                }}
                className="h-8 px-3 rounded-[8px] bg-[#0e71eb] hover:bg-[#0c60c8] text-white text-[12px] font-medium flex items-center gap-1.5 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" /> Copy Link
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onShowToast("Connected with Zoom Enhanced Encryption")}
            title="Encryption information"
            className="w-7 h-7 rounded-full hover:bg-[#222327] flex items-center justify-center text-[#24b457] cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onShowToast("My Notes active in companion sidebar")}
            title="My Notes"
            className="w-7 h-7 rounded-full hover:bg-[#222327] flex items-center justify-center text-[#a1a7b3] cursor-pointer"
          >
            <NotebookPen className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoomAiOpen((p) => !p)}
            title="Zoom AI"
            className={`w-7 h-7 rounded-full flex items-center justify-center cursor-pointer ${
              zoomAiOpen ? "bg-[#2e3142]" : "hover:bg-[#222327]"
            }`}
          >
            <ZoomAiSparkleIcon className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onShowToast("View: Speaker / Gallery")}
            title="View"
            className="w-7 h-7 rounded-full hover:bg-[#222327] flex items-center justify-center text-[#a1a7b3] cursor-pointer"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onEndMeeting}
            title="Switch to Workplace Home"
            className="h-6 px-2 rounded-full bg-white text-[#131314] text-[10.5px] font-bold flex items-center cursor-pointer"
          >
            zm
          </button>
        </div>
      </header>

      {/* Main Meeting Canvas + Stackable Right Drawers */}
      <div className="flex-1 min-h-0 flex gap-2 px-3 pb-2 overflow-hidden relative">
        {/* Stage */}
        <main className="flex-1 min-w-0 rounded-[12px] bg-[#1a1a1c] border border-white/6 relative flex items-center justify-center overflow-hidden">
          {sharing && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-[8px] bg-[#247f40] text-white text-[12px] font-medium flex items-center gap-3 z-20 shadow">
              <span>You are screen sharing</span>
              <button
                type="button"
                onClick={() => setSharing(false)}
                className="px-2 py-0.5 rounded bg-[#da1639] text-[11px] cursor-pointer"
              >
                Stop Share
              </button>
            </div>
          )}

          {camOff ? (
            <div className="flex flex-col items-center gap-2">
              <ZoomUserAvatar size="lg" />
              {handRaised && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#f59e0b] text-[#131314] text-[11.5px] font-semibold">
                  ✋ Hand Raised
                </span>
              )}
            </div>
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#1f293d] via-[#171c28] to-[#111318] flex flex-col items-center justify-center gap-2">
              <ZoomUserAvatar size="lg" />
              <span className="px-2.5 py-1 rounded-full bg-black/50 text-[11.5px] text-white/80">
                Simulated Camera Preview · Background: {selectedBg}
              </span>
            </div>
          )}

          {/* Bottom-left Host Nameplate */}
          <div className="absolute left-3 bottom-3 px-2 py-1 rounded-[5px] bg-black/70 flex items-center gap-1.5 text-[12px]">
            {micMuted ? (
              <MicOff className="w-3.5 h-3.5 text-[#da1639]" />
            ) : (
              <Mic className="w-3.5 h-3.5 text-[#24b457]" />
            )}
            <span>{ZOOM_USER.name}</span>
          </div>

          {/* Captions Overlay */}
          {captionsEnabled && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-[8px] bg-black/80 text-[13px] text-white border border-white/10 max-w-md text-center">
              [Live Captions · English]: Welcome everyone to {ZOOM_USER.name}&apos;s Zoom Meeting.
            </div>
          )}

          {/* Reaction Bursts */}
          <div className="pointer-events-none fixed left-1/2 -translate-x-1/2 bottom-20 z-40 flex gap-2">
            {bursts.map((b) => (
              <span
                key={b.id}
                className="zm-reaction-float px-3 py-1 rounded-full bg-[#222327]/95 border border-white/15 shadow-lg text-[15px] font-semibold"
              >
                {b.label}
              </span>
            ))}
          </div>
        </main>

        {/* Right Sidebars Column */}
        {(participantsOpen || chatOpen || hostToolsOpen || zoomAiOpen) && (
          <aside className="w-[330px] lg:w-[350px] shrink-0 flex flex-col gap-2 overflow-hidden">
            {participantsOpen && (
              <section className="rounded-[12px] bg-[#1f2023] border border-white/8 flex flex-col overflow-hidden flex-1 min-h-0">
                <div className="h-10 px-3.5 border-b border-white/8 flex items-center justify-between text-[13.5px] font-medium">
                  <span>Participants (1)</span>
                  <button
                    type="button"
                    onClick={() => setParticipantsOpen(false)}
                    className="p-1 rounded hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 p-3 overflow-y-auto zm-scroll">
                  <div className="flex items-center justify-between py-1.5">
                    <div className="flex items-center gap-2.5">
                      <ZoomUserAvatar size="xs" />
                      <span className="text-[13px]">{ZOOM_USER.name} (Host, me)</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#da1639]">
                      {micMuted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5 text-[#24b457]" />}
                      {camOff ? <CameraOff className="w-3.5 h-3.5" /> : <Camera className="w-3.5 h-3.5 text-[#24b457]" />}
                    </div>
                  </div>
                </div>
                <div className="p-2.5 border-t border-white/8 flex items-center justify-between gap-2 text-[12px]">
                  <button
                    type="button"
                    onClick={() => onShowToast("Copied invite link")}
                    className="flex-1 h-7 rounded-[6px] bg-[#2c2d31] hover:bg-[#38393e] cursor-pointer"
                  >
                    Invite
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMicMuted(true);
                      onShowToast("Muted all participants");
                    }}
                    className="flex-1 h-7 rounded-[6px] bg-[#2c2d31] hover:bg-[#38393e] cursor-pointer"
                  >
                    Mute All
                  </button>
                </div>
              </section>
            )}

            {chatOpen && (
              <section className="rounded-[12px] bg-[#1f2023] border border-white/8 flex flex-col overflow-hidden flex-1 min-h-0">
                <div className="h-10 px-3.5 border-b border-white/8 flex items-center justify-between text-[13.5px] font-medium">
                  <span>{ZOOM_USER.name}&apos;s Zoom Meeting</span>
                  <button
                    type="button"
                    onClick={() => setChatOpen(false)}
                    className="p-1 rounded hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 p-3 overflow-y-auto zm-scroll space-y-2.5 text-[12.5px]">
                  {chatTipVisible && (
                    <div className="rounded-[10px] bg-[#2c2d32] border border-white/10 p-3 space-y-2">
                      <p className="font-semibold">Continue the Conversation</p>
                      <p className="text-[#a1a7b3] leading-snug">
                        There&apos;s now a meeting group chat named after this meeting in Team Chat.
                      </p>
                      <button
                        type="button"
                        onClick={() => setChatTipVisible(false)}
                        className="px-2.5 py-1 rounded bg-[#0e71eb] text-white text-[11.5px] font-medium cursor-pointer"
                      >
                        Got it
                      </button>
                    </div>
                  )}
                  {chatMessages.map((m) => (
                    <div key={m.id} className="space-y-0.5">
                      <p className="text-[11px] text-[#a1a7b3]">
                        {m.sender} · {m.time}
                      </p>
                      <p className="rounded-[8px] bg-[#2c2d32] px-2.5 py-1.5">{m.text}</p>
                    </div>
                  ))}
                </div>
                <div className="p-2.5 border-t border-white/8 space-y-1.5">
                  <div className="text-[11px] text-[#a1a7b3] flex items-center gap-1.5">
                    <span>To:</span>
                    <span className="px-2 py-0.5 rounded bg-[#0e71eb] text-white font-medium">
                      Meeting Group Chat
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={chatDraft}
                      onChange={(e) => setChatDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSendChat();
                      }}
                      placeholder="Type message here ..."
                      className="flex-1 h-8 px-2.5 rounded-[6px] bg-[#141416] border border-white/10 text-[12.5px] outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleSendChat}
                      className="p-1.5 rounded-[6px] bg-[#0e71eb] text-white cursor-pointer"
                      aria-label="Send in-call chat"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </section>
            )}

            {hostToolsOpen && (
              <section className="rounded-[12px] bg-[#1f2023] border border-white/8 flex flex-col overflow-hidden flex-1 min-h-0 text-[12.5px]">
                <div className="h-10 px-3.5 border-b border-white/8 flex items-center justify-between font-medium">
                  <span>Host tools</span>
                  <button
                    type="button"
                    onClick={() => setHostToolsOpen(false)}
                    className="p-1 rounded hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 p-3.5 overflow-y-auto zm-scroll space-y-3">
                  <p className="text-[11.5px] text-[#a1a7b3] uppercase">Meeting controls</p>
                  <label className="flex items-center justify-between cursor-pointer">
                    <span>Waiting room</span>
                    <input
                      type="checkbox"
                      checked={waitingRoom}
                      onChange={() => setWaitingRoom((p) => !p)}
                      className="accent-[#0e71eb] w-4 h-4"
                    />
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <span>Lock meeting</span>
                    <input
                      type="checkbox"
                      checked={lockMeeting}
                      onChange={() => setLockMeeting((p) => !p)}
                      className="accent-[#0e71eb] w-4 h-4"
                    />
                  </label>
                  <p className="text-[11.5px] text-[#a1a7b3] uppercase pt-2">
                    Participant permissions
                  </p>
                  <label className="flex items-center justify-between cursor-pointer">
                    <span>Unmute self</span>
                    <input
                      type="checkbox"
                      checked={allowUnmuteSelf}
                      onChange={() => setAllowUnmuteSelf((p) => !p)}
                      className="accent-[#0e71eb] w-4 h-4"
                    />
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <span>Start video</span>
                    <input
                      type="checkbox"
                      checked={allowStartVideo}
                      onChange={() => setAllowStartVideo((p) => !p)}
                      className="accent-[#0e71eb] w-4 h-4"
                    />
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <span>Chat</span>
                    <input
                      type="checkbox"
                      checked={allowChat}
                      onChange={() => setAllowChat((p) => !p)}
                      className="accent-[#0e71eb] w-4 h-4"
                    />
                  </label>
                </div>
              </section>
            )}

            {zoomAiOpen && (
              <section className="rounded-[12px] bg-[#1f2023] border border-white/8 flex flex-col overflow-hidden flex-1 min-h-0 text-[12.5px]">
                <div className="h-10 px-3.5 border-b border-white/8 flex items-center justify-between font-medium">
                  <span className="flex items-center gap-1.5">
                    <ZoomAiSparkleIcon className="w-4 h-4" /> Zoom AI
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomAiOpen(false)}
                    className="p-1 rounded hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-3.5 space-y-3 overflow-y-auto zm-scroll">
                  <div>
                    <p className="font-medium mb-1">Who can ask Zoom AI questions</p>
                    <select className="w-full h-8 px-2 rounded bg-[#2c2d32] border border-white/10">
                      <option>All participants only from when they join</option>
                      <option>Only host</option>
                    </select>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Who will receive a summary after this meeting?</p>
                    <select className="w-full h-8 px-2 rounded bg-[#2c2d32] border border-white/10">
                      <option>Only meeting host</option>
                      <option>All invited participants</option>
                    </select>
                  </div>
                </div>
              </section>
            )}
          </aside>
        )}
      </div>

      {/* Bottom 48px Button Toolbar matching exact Web Client DOM */}
      <footer className="h-[64px] shrink-0 bg-[#131314] px-3 flex items-center justify-between relative z-30">
        {/* Left: Unmute ^, Video ^ */}
        <div className="flex items-center gap-1 relative">
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMicMuted((p) => !p)}
              className="h-12 min-w-[66px] px-2 rounded-[8px] hover:bg-white/8 flex flex-col items-center justify-center gap-1 text-[11.5px] cursor-pointer"
            >
              {micMuted ? <MicOff className="w-4 h-4 text-[#da1639]" /> : <Mic className="w-4 h-4" />}
              <span>{micMuted ? "Unmute" : "Mute"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !audioMenuOpen;
                closeMenus();
                setAudioMenuOpen(next);
              }}
              aria-label="More audio controls"
              className="h-9 px-1 rounded-[6px] hover:bg-white/10 text-[#a1a7b3] cursor-pointer"
            >
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
          </div>

          {audioMenuOpen && (
            <div className="absolute left-0 bottom-14 w-60 rounded-[10px] bg-[#222327] border border-white/12 shadow-2xl p-1.5 text-[12.5px] z-50">
              <p className="px-2.5 py-1 text-[11px] text-[#a1a7b3]">Select a Microphone</p>
              <div className="px-2.5 py-1.5 rounded-[6px] bg-[#0e71eb]/20 text-white">
                ✓ Default - Microphone Array
              </div>
              <button
                type="button"
                onClick={() => {
                  closeMenus();
                  setSettingsTab("Audio");
                  setRoomSettingsOpen(true);
                }}
                className="w-full mt-1 px-2.5 py-1.5 rounded-[6px] hover:bg-white/10 text-left cursor-pointer"
              >
                Audio Settings...
              </button>
            </div>
          )}

          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setCamOff((p) => !p)}
              className="h-12 min-w-[66px] px-2 rounded-[8px] hover:bg-white/8 flex flex-col items-center justify-center gap-1 text-[11.5px] cursor-pointer"
            >
              {camOff ? <CameraOff className="w-4 h-4 text-[#da1639]" /> : <Camera className="w-4 h-4" />}
              <span>{camOff ? "Video" : "Stop Video"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !videoMenuOpen;
                closeMenus();
                setVideoMenuOpen(next);
              }}
              aria-label="More video controls"
              className="h-9 px-1 rounded-[6px] hover:bg-white/10 text-[#a1a7b3] cursor-pointer"
            >
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
          </div>

          {videoMenuOpen && (
            <div className="absolute left-20 bottom-14 w-56 rounded-[10px] bg-[#222327] border border-white/12 shadow-2xl p-1.5 text-[12.5px] z-50">
              <p className="px-2.5 py-1 text-[11px] text-[#a1a7b3]">Select a Camera</p>
              <div className="px-2.5 py-1.5 rounded-[6px] bg-[#0e71eb]/20 text-white">
                ✓ Integrated Webcam
              </div>
              <button
                type="button"
                onClick={() => {
                  closeMenus();
                  setSettingsTab("Background");
                  setRoomSettingsOpen(true);
                }}
                className="w-full mt-1 px-2.5 py-1.5 rounded-[6px] hover:bg-white/10 text-left cursor-pointer"
              >
                Choose Virtual Background...
              </button>
            </div>
          )}
        </div>

        {/* Center Controls */}
        <div className="flex items-center gap-1 relative overflow-x-auto">
          <button
            type="button"
            onClick={() => setParticipantsOpen((p) => !p)}
            className={`h-12 min-w-[78px] px-2 rounded-[8px] flex flex-col items-center justify-center gap-1 text-[11.5px] cursor-pointer ${
              participantsOpen ? "bg-white/15" : "hover:bg-white/8"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Participants (1)</span>
          </button>

          <button
            type="button"
            onClick={() => setChatOpen((p) => !p)}
            className={`h-12 min-w-[66px] px-2 rounded-[8px] flex flex-col items-center justify-center gap-1 text-[11.5px] cursor-pointer ${
              chatOpen ? "bg-white/15" : "hover:bg-white/8"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const next = !reactOpen;
              closeMenus();
              setReactOpen(next);
            }}
            className={`h-12 min-w-[66px] px-2 rounded-[8px] flex flex-col items-center justify-center gap-1 text-[11.5px] cursor-pointer ${
              reactOpen ? "bg-white/15" : "hover:bg-white/8"
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>React</span>
          </button>

          <button
            type="button"
            onClick={() => setSharing((p) => !p)}
            className={`h-12 min-w-[66px] px-2 rounded-[8px] flex flex-col items-center justify-center gap-1 text-[11.5px] cursor-pointer ${
              sharing ? "bg-[#247f40]" : "hover:bg-white/8"
            }`}
          >
            <MonitorUp className="w-4 h-4 text-[#24b457]" />
            <span>Share</span>
          </button>

          <button
            type="button"
            onClick={() => setHostToolsOpen((p) => !p)}
            className={`h-12 min-w-[72px] px-2 rounded-[8px] flex flex-col items-center justify-center gap-1 text-[11.5px] cursor-pointer ${
              hostToolsOpen ? "bg-white/15" : "hover:bg-white/8"
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Host tools</span>
          </button>

          <button
            type="button"
            onClick={() => setCaptionsModalOpen(true)}
            className={`hidden sm:flex h-12 min-w-[82px] px-2 rounded-[8px] flex-col items-center justify-center gap-1 text-[11.5px] cursor-pointer ${
              captionsEnabled ? "bg-white/15" : "hover:bg-white/8"
            }`}
          >
            <Captions className="w-4 h-4" />
            <span>Show Captions</span>
          </button>

          <button
            type="button"
            onClick={() => {
              closeMenus();
              setRoomSettingsOpen(true);
            }}
            className="h-12 min-w-[62px] px-2 rounded-[8px] hover:bg-white/8 flex flex-col items-center justify-center gap-1 text-[11.5px] cursor-pointer"
          >
            <MoreHorizontal className="w-4 h-4" />
            <span>More</span>
          </button>

          {reactOpen && (
            <div className="fixed left-1/2 -translate-x-1/2 bottom-16 w-[300px] rounded-[12px] bg-[#222327] border border-white/12 shadow-2xl p-3 space-y-2.5 z-50">
              <div className="flex justify-between">
                {["👏", "👍", "❤️", "😂", "😮", "🎉"].map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => triggerReaction(em)}
                    className="w-9 h-9 rounded-[8px] hover:bg-white/10 text-[18px] cursor-pointer"
                  >
                    {em}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11.5px]">
                {["Yes", "No", "Slow down", "Speed up", "I'm away"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => triggerReaction(st)}
                    className="px-2 py-1 rounded bg-[#2c2d32] hover:bg-[#38393e] cursor-pointer"
                  >
                    {st}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setHandRaised((p) => !p)}
                className="w-full h-8 rounded-[8px] bg-[#2c2d32] hover:bg-[#38393e] flex items-center justify-center gap-1.5 text-[12.5px] font-medium cursor-pointer"
              >
                <Hand className="w-3.5 h-3.5 text-[#f59e0b]" />
                <span>{handRaised ? "Lower Hand" : "Raise Hand"}</span>
              </button>
            </div>
          )}
        </div>

        {/* Right: Red End CTA + Confirmation Popover */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              const next = !endConfirmOpen;
              closeMenus();
              setEndConfirmOpen(next);
            }}
            className="h-12 min-w-[64px] px-3 rounded-[8px] hover:bg-white/8 flex flex-col items-center justify-center gap-1 text-[11.5px] cursor-pointer"
          >
            <span className="w-5 h-5 rounded-full bg-[#da1639] text-white flex items-center justify-center text-[11px] font-bold">
              ×
            </span>
            <span>End</span>
          </button>

          {endConfirmOpen && (
            <div className="absolute right-0 bottom-14 w-56 rounded-[12px] bg-[#222327] border border-white/12 shadow-2xl p-3 space-y-2 z-50 text-[13px]">
              <button
                type="button"
                onClick={onEndMeeting}
                className="w-full h-9 rounded-[8px] bg-[#da1639] hover:bg-[#bd1230] text-white font-medium cursor-pointer"
              >
                End Meeting for All
              </button>
              <button
                type="button"
                onClick={onEndMeeting}
                className="w-full h-9 rounded-[8px] bg-[#2c2d32] hover:bg-[#38393e] text-white cursor-pointer"
              >
                Leave Meeting
              </button>
              <button
                type="button"
                onClick={() => setEndConfirmOpen(false)}
                className="w-full h-8 rounded-[8px] hover:bg-white/10 text-[#a1a7b3] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </footer>

      {/* Show Captions Language Modal */}
      {captionsModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-[380px] rounded-[12px] bg-[#222327] border border-white/12 p-5 space-y-4 text-[13px]">
            <h3 className="text-[15px] font-semibold">
              Set the caption language for this meeting
            </h3>
            <select className="w-full h-9 px-3 rounded-[8px] bg-[#131314] border border-white/15">
              <option>English</option>
              <option>Japanese</option>
              <option>Hindi</option>
            </select>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCaptionsModalOpen(false)}
                className="h-8 px-3 rounded-[6px] bg-[#2c2d32] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setCaptionsEnabled(true);
                  setCaptionsModalOpen(false);
                }}
                className="h-8 px-4 rounded-[6px] bg-[#0e71eb] font-medium cursor-pointer"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6-Tab In-Meeting Settings Modal */}
      {roomSettingsOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div className="w-full max-w-[660px] h-[480px] rounded-[14px] bg-[#222327] border border-white/12 shadow-2xl flex flex-col overflow-hidden text-[13px]">
            <div className="h-12 px-5 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold">Settings</h3>
              <button
                type="button"
                onClick={() => setRoomSettingsOpen(false)}
                className="p-1 rounded hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0 flex">
              <nav className="w-44 shrink-0 border-r border-white/10 p-2.5 space-y-1">
                {(
                  ["General", "Video", "Audio", "Background", "Statistics", "About"] as const
                ).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSettingsTab(t)}
                    className={`w-full px-3 py-2 rounded-[8px] text-left cursor-pointer ${
                      settingsTab === t ? "bg-[#0e71eb] font-medium" : "hover:bg-white/8"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </nav>
              <div className="flex-1 p-5 overflow-y-auto zm-scroll space-y-4">
                {settingsTab === "Audio" && (
                  <div className="space-y-4">
                    <div>
                      <p className="font-semibold mb-1.5">Speaker</p>
                      <div className="p-2.5 rounded bg-[#18191c] border border-white/10">
                        Default - SAMSUNG (Intel(R) Display Audio)
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold mb-1.5">Audio Profile · Background noise suppression</p>
                      <label className="flex items-center gap-2">
                        <input type="radio" defaultChecked className="accent-[#0e71eb]" />
                        <span>Zoom background noise removal</span>
                      </label>
                    </div>
                  </div>
                )}
                {settingsTab === "Background" && (
                  <div className="space-y-3">
                    <p className="font-semibold">Virtual Backgrounds</p>
                    <div className="grid grid-cols-3 gap-2">
                      {["None", "Blur", "San Francisco Bridge", "Aurora Studio"].map(
                        (bg) => (
                          <button
                            key={bg}
                            type="button"
                            onClick={() => setSelectedBg(bg)}
                            className={`h-16 rounded-[8px] border text-[12px] cursor-pointer ${
                              selectedBg === bg
                                ? "border-[#0e71eb] bg-[#0e71eb]/20"
                                : "border-white/10 bg-[#18191c]"
                            }`}
                          >
                            {bg}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}
                {settingsTab !== "Audio" && settingsTab !== "Background" && (
                  <div className="space-y-2 text-[#a1a7b3]">
                    <p className="text-white font-semibold">{settingsTab}</p>
                    <p>Zoom Web Client · Version 7.2.10.13179 · Enhanced Encryption Active</p>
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
