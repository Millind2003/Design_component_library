"use client";

import React, { useState } from "react";
import {
  Check,
  ChevronDown,
  Lock,
  Search,
  Settings,
  User,
  Video,
  Volume2,
  X,
  MessageSquare,
} from "lucide-react";
import { ZOOM_MEETING_HISTORY, ZOOM_SEARCH_HITS, ZOOM_USER } from "./data";
import { ZoomUserAvatar } from "./icons";
import type { ZoomScreen } from "./types";

/* ─── 1. Join Meeting Modal ─── */
export function JoinMeetingModal({
  open,
  onClose,
  onJoin,
}: {
  open: boolean;
  onClose: () => void;
  onJoin: (meetingId: string) => void;
}) {
  const [meetingId, setMeetingId] = useState("");
  const [historyOpen, setHistoryOpen] = useState(false);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/35 flex items-center justify-center p-4">
      <div className="w-full max-w-[440px] rounded-[16px] bg-white shadow-2xl border border-[#dfe3e8] p-6 text-[#222325]">
        <h2 className="text-[18px] font-semibold mb-4">Join Meeting</h2>

        <label className="block text-[13px] font-medium text-[#555b62] mb-1.5">
          Meeting ID or Personal Link Name
        </label>
        <div className="relative">
          <div className="h-10 rounded-[10px] border border-[#c1c6ce] focus-within:border-[#0d6bde] px-3 flex items-center gap-2">
            <input
              type="text"
              value={meetingId}
              onChange={(e) => setMeetingId(e.target.value)}
              placeholder="e.g. 619 139 3431"
              className="flex-1 text-[13.5px] outline-none"
            />
            <button
              type="button"
              onClick={() => setHistoryOpen((p) => !p)}
              aria-label="Meeting history list"
              className="p-1 text-[#686f79] hover:text-[#222325] cursor-pointer"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {historyOpen && (
            <div className="absolute left-0 right-0 top-11 rounded-[10px] bg-white border border-[#dfe3e8] shadow-xl py-1 z-20 text-[13px]">
              {ZOOM_MEETING_HISTORY.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setMeetingId(item.split(" ")[0] + " " + item.split(" ")[1] + " " + item.split(" ")[2]);
                    setHistoryOpen(false);
                  }}
                  className="w-full px-3 py-2 text-left hover:bg-[#f1f4f6] cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-4 rounded-[10px] bg-[#ecf4fd] hover:bg-[#dcebfa] text-[#0d6bde] text-[13.5px] font-medium cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!meetingId.trim()}
            onClick={() => onJoin(meetingId)}
            className="h-9 px-5 rounded-[10px] bg-[#0e71eb] hover:bg-[#0c60c8] disabled:bg-[#eef1f4] disabled:text-[#939ba4] text-white text-[13.5px] font-medium cursor-pointer"
          >
            Join
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── 2. Pre-Join Launcher Modal ("Join in Zoom Workplace app?") ─── */
export function PreJoinPromptModal({
  open,
  onClose,
  onJoinInBrowser,
  onJoinInApp,
}: {
  open: boolean;
  onClose: () => void;
  onJoinInBrowser: () => void;
  onJoinInApp: () => void;
}) {
  const [rememberChoice, setRememberChoice] = useState(false);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/35 flex items-center justify-center p-4">
      <div className="w-full max-w-[480px] rounded-[16px] bg-white border border-[#dfe3e8] shadow-2xl p-6 text-[#222325]">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[18px] font-semibold">
            Join in Zoom Workplace app?
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full hover:bg-[#f1f4f6] text-[#686f79] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[13.5px] text-[#555b62] leading-relaxed">
          Zoom recommends joining meetings and webinars in the desktop app for a better experience.
        </p>
        <p className="text-[13px] text-[#686f79] mt-2">
          You can change this setting later.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-[13px] text-[#222325] cursor-pointer">
            <input
              type="checkbox"
              checked={rememberChoice}
              onChange={() => setRememberChoice((p) => !p)}
              className="accent-[#0d6bde] w-4 h-4"
            />
            <span>Remember my choice</span>
          </label>

          <div className="flex items-center gap-2.5 justify-end">
            <button
              type="button"
              onClick={onJoinInBrowser}
              className="h-9 px-4 rounded-[10px] bg-[#ecf4fd] hover:bg-[#dcebfa] text-[#0d6bde] text-[13.5px] font-medium cursor-pointer"
            >
              Join in browser
            </button>
            <button
              type="button"
              onClick={onJoinInApp}
              className="h-9 px-4 rounded-[10px] bg-[#0e71eb] hover:bg-[#0c60c8] text-white text-[13.5px] font-medium cursor-pointer"
            >
              Join in app
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── 3. Upgrade Plans Modal ("Upgrade your Zoom experience") ─── */
export function UpgradePricingModal({
  open,
  onClose,
  onSelectPlan,
}: {
  open: boolean;
  onClose: () => void;
  onSelectPlan: (plan: "Pro" | "Business") => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-[920px] rounded-[16px] bg-white border border-[#dfe3e8] shadow-2xl overflow-hidden text-[#222325]">
        <div className="px-6 py-4 flex items-start justify-between">
          <div>
            <h2 className="text-[20px] font-semibold">
              Upgrade your Zoom experience
            </h2>
            <p className="text-[13px] text-[#555b62] mt-0.5">
              Unlock longer meetings, advanced collaboration tools, and powerful features.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#f1f4f6] text-[#686f79] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 pb-7 grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {/* Basic */}
          <div className="rounded-[12px] border border-[#dfe3e8] p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-1.5 py-0.5 rounded bg-[#0e71eb] text-white text-[10px] font-bold">
                  zoom
                </span>
                <span className="px-2 py-0.5 rounded-full border border-[#c1c6ce] text-[10px] font-semibold text-[#0d6bde]">
                  CURRENT
                </span>
              </div>
              <p className="text-[12px] text-[#555b62]">Workplace</p>
              <h3 className="text-[22px] font-semibold">Basic</h3>
              <p className="text-[16px] font-semibold mt-2">Free</p>
              <ul className="mt-5 space-y-2 text-[12.5px] text-[#555b62]">
                <li>✓ 40 minutes per meeting</li>
                <li>✓ 100 participants per meeting</li>
                <li>✓ Limited AI features</li>
                <li>✓ Team Chat instant messaging</li>
              </ul>
            </div>
          </div>

          {/* Pro (Most Popular) */}
          <div className="rounded-[12px] border-2 border-[#0d6bde] overflow-hidden flex flex-col justify-between shadow-md">
            <div className="bg-[#0d6bde] text-white text-center text-[11.5px] font-semibold py-1">
              Most popular
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="px-1.5 py-0.5 rounded bg-[#0e71eb] text-white text-[10px] font-bold">
                  zoom
                </span>
                <p className="text-[12px] text-[#555b62] mt-2">Workplace</p>
                <h3 className="text-[22px] font-semibold">Pro</h3>
                <p className="text-[16px] font-semibold mt-2">₹1,239</p>
                <p className="text-[11.5px] text-[#686f79]">
                  /user/month · billed annually · excluding GST
                </p>
                <button
                  type="button"
                  onClick={() => onSelectPlan("Pro")}
                  className="mt-4 w-full h-9 rounded-[8px] bg-[#0d6bde] hover:bg-[#0c60c8] text-white text-[13.5px] font-medium cursor-pointer"
                >
                  Buy now
                </button>
                <ul className="mt-5 space-y-2 text-[12.5px] text-[#555b62]">
                  <li>✓ <strong>30 hours</strong> per meeting</li>
                  <li>✓ 100 participants per meeting</li>
                  <li className="text-[#7c3aed] font-medium">
                    ✓ Unlimited AI note-taking (My Notes)
                  </li>
                  <li>✓ Cloud recording & Clips Plus</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Business */}
          <div className="rounded-[12px] border border-[#dfe3e8] p-5 flex flex-col justify-between">
            <div>
              <span className="px-1.5 py-0.5 rounded bg-[#0e71eb] text-white text-[10px] font-bold">
                zoom
              </span>
              <p className="text-[12px] text-[#555b62] mt-2">Workplace</p>
              <h3 className="text-[22px] font-semibold">Business</h3>
              <p className="text-[16px] font-semibold mt-2">₹1,704</p>
              <p className="text-[11.5px] text-[#686f79]">
                /user/month · billed annually · excluding GST
              </p>
              <button
                type="button"
                onClick={() => onSelectPlan("Business")}
                className="mt-4 w-full h-9 rounded-[8px] border border-[#dfe3e8] hover:bg-[#f1f4f6] text-[#222325] text-[13.5px] font-medium cursor-pointer"
              >
                Buy now
              </button>
              <ul className="mt-5 space-y-2 text-[12.5px] text-[#555b62]">
                <li>✓ <strong>30 hours</strong> per meeting</li>
                <li>✓ <strong>300 participants</strong> per meeting</li>
                <li>✓ Scheduler included</li>
                <li>✓ Unlimited Whiteboards & SSO</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── 4. Checkout Cart CTA Modal ("Redeem offer" / "Buy now") ─── */
export function CheckoutCartModal({
  open,
  planName,
  onClose,
  onComplete,
}: {
  open: boolean;
  planName: "Pro" | "Business";
  onClose: () => void;
  onComplete: (msg: string) => void;
}) {
  const [users, setUsers] = useState(1);
  const [cycle, setCycle] = useState<"annual-prepaid" | "annual-monthly" | "monthly">("annual-prepaid");

  if (!open) return null;

  const annualUnit = planName === "Business" ? 20448 : 14871;
  const subtotal = annualUnit * users;
  const discount = cycle === "annual-prepaid" ? Math.round(subtotal * 0.3) : 0;
  const total = subtotal - discount;

  return (
    <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-[840px] rounded-[16px] bg-white border border-[#dfe3e8] shadow-2xl overflow-hidden text-[#222325]">
        <div className="px-6 py-4 border-b border-[#dfe3e8] flex items-center justify-between">
          <h2 className="text-[18px] font-semibold">Your cart</h2>
          <div className="flex items-center gap-3 text-[12.5px] text-[#686f79]">
            <span>Signed in as {ZOOM_USER.email}</span>
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-full hover:bg-[#f1f4f6] text-[#222325] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-[1.35fr_1fr] gap-5">
          {/* Left Plan Configuration */}
          <div className="rounded-[12px] border border-[#dfe3e8] p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#0e71eb] text-white text-[10px] font-bold flex items-center justify-center">
                  zoom
                </span>
                <h3 className="text-[15px] font-semibold">
                  Zoom Workplace {planName}
                </h3>
              </div>
              <span className="text-[12px] text-[#0d6bde] font-medium">
                Plan details
              </span>
            </div>

            <div>
              <p className="text-[12.5px] font-medium mb-1.5">
                Select the number of users
              </p>
              <div className="inline-flex items-center rounded-[8px] border border-[#c1c6ce] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setUsers((u) => Math.max(1, u - 1))}
                  className="w-8 h-8 hover:bg-[#f1f4f6] font-semibold cursor-pointer"
                >
                  −
                </button>
                <span className="w-10 text-center text-[13px] font-semibold">
                  {users}
                </span>
                <button
                  type="button"
                  onClick={() => setUsers((u) => u + 1)}
                  className="w-8 h-8 hover:bg-[#f1f4f6] font-semibold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <p className="text-[12.5px] font-medium mb-2">
                Select a subscription cycle
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  [
                    {
                      id: "annual-prepaid",
                      title: "Annual prepaid",
                      price: planName === "Business" ? "₹1,704" : "₹1,239",
                      note: "/user/mo, billed annually",
                    },
                    {
                      id: "annual-monthly",
                      title: "Annual billed monthly",
                      price: planName === "Business" ? "₹1,990" : "₹1,477",
                      note: "12 monthly payments",
                    },
                    {
                      id: "monthly",
                      title: "Monthly",
                      price: planName === "Business" ? "₹2,150" : "₹1,580",
                      note: "Billed monthly",
                    },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCycle(opt.id)}
                    className={`p-3 rounded-[10px] border text-left cursor-pointer ${
                      cycle === opt.id
                        ? "border-[#0d6bde] bg-[#ecf4fd]/40"
                        : "border-[#dfe3e8] hover:border-[#939ba4]"
                    }`}
                  >
                    <p className="text-[12px] font-medium">{opt.title}</p>
                    <p className="text-[15px] font-bold mt-1">{opt.price}</p>
                    <p className="text-[10.5px] text-[#686f79] mt-0.5">{opt.note}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Order Summary */}
          <div className="rounded-[12px] bg-[#f7f9fa] border border-[#dfe3e8] p-4 flex flex-col justify-between gap-4">
            <div className="space-y-3 text-[13px]">
              <h3 className="text-[15px] font-semibold">Order summary</h3>
              <div className="flex justify-between">
                <span>Zoom Workplace {planName}</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#247f40]">
                  <span>Cyber Week Discount (30%)</span>
                  <span>-₹{discount.toLocaleString("en-IN")}</span>
                </div>
              )}

              <div className="rounded-[8px] border border-[#c1c6ce] bg-white px-3 py-1.5 text-[12px] font-mono text-[#555b62] flex items-center justify-between">
                <span>PRICING_PROMOTION</span>
                <span className="text-[#247f40] font-sans font-medium flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Applied
                </span>
              </div>

              <div className="pt-2 border-t border-[#dfe3e8] flex items-center justify-between font-semibold text-[15px]">
                <span>Today&apos;s total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() =>
                  onComplete(
                    `Checkout preview completed for ${users}× Zoom Workplace ${planName} (₹${total.toLocaleString("en-IN")})`
                  )
                }
                className="w-full h-10 rounded-[8px] bg-[#0d6bde] hover:bg-[#0c60c8] text-white text-[13.5px] font-medium cursor-pointer"
              >
                Continue to checkout
              </button>
              <p className="text-[11px] text-[#686f79] flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" /> Secure checkout
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── 5. Ctrl+K Global Search Modal ─── */
export function SearchModal({
  open,
  onClose,
  onSelectTarget,
}: {
  open: boolean;
  onClose: () => void;
  onSelectTarget: (s: ZoomScreen) => void;
}) {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("Top results");
  if (!open) return null;

  const filtered = ZOOM_SEARCH_HITS.filter((hit) => {
    const matchTab = activeTab === "Top results" || hit.category === activeTab;
    const matchQuery =
      !query.trim() ||
      hit.title.toLowerCase().includes(query.toLowerCase()) ||
      hit.subtitle.toLowerCase().includes(query.toLowerCase());
    return matchTab && matchQuery;
  });

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-start justify-center pt-16 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[720px] rounded-[16px] bg-white border border-[#dfe3e8] shadow-2xl overflow-hidden text-[#222325]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-14 px-4 border-b border-[#dfe3e8] flex items-center gap-3">
          <Search className="w-4 h-4 text-[#686f79]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for people, messages, files, and more"
            className="flex-1 text-[14px] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full hover:bg-[#f1f4f6] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 py-2 border-b border-[#dfe3e8] flex items-center gap-2 overflow-x-auto text-[12px]">
          {[
            "Top results",
            "Contacts",
            "Chats and channels",
            "Canvas",
            "Whiteboards",
          ].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 rounded-full shrink-0 cursor-pointer ${
                activeTab === tab
                  ? "bg-[#ecf4fd] text-[#0d6bde] font-medium"
                  : "text-[#555b62] hover:bg-[#f1f4f6]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="max-h-[340px] overflow-y-auto zm-scroll p-3 space-y-1">
          {filtered.map((hit) => (
            <button
              key={hit.id}
              type="button"
              onClick={() => {
                onSelectTarget(hit.targetScreen);
                onClose();
              }}
              className="w-full px-3 py-2.5 rounded-[10px] hover:bg-[#f1f4f6] text-left flex items-center justify-between cursor-pointer"
            >
              <div>
                <p className="text-[13.5px] font-medium">{hit.title}</p>
                <p className="text-[12px] text-[#686f79]">{hit.subtitle}</p>
              </div>
              <span className="text-[11px] px-2 py-0.5 rounded bg-[#f1f4f6] text-[#555b62]">
                {hit.category}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── 6. 5-Tab Workspace Settings Modal ─── */
export function WorkspaceSettingsModal({
  open,
  alwaysJoinBrowser,
  onToggleAlwaysJoinBrowser,
  onClose,
  onUpgrade,
}: {
  open: boolean;
  alwaysJoinBrowser: boolean;
  onToggleAlwaysJoinBrowser: () => void;
  onClose: () => void;
  onUpgrade: () => void;
}) {
  const [tab, setTab] = useState<"General" | "Audio" | "Video" | "Chat" | "My account">("General");
  const [skinTheme, setSkinTheme] = useState("Classic");
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="w-full max-w-[740px] h-[500px] rounded-[16px] bg-white border border-[#dfe3e8] shadow-2xl flex flex-col overflow-hidden text-[#222325]">
        <div className="h-12 px-5 border-b border-[#dfe3e8] flex items-center justify-between">
          <h2 className="text-[16px] font-semibold">Settings</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full hover:bg-[#f1f4f6] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 min-h-0 flex">
          <nav className="w-[180px] shrink-0 border-r border-[#dfe3e8] p-2.5 space-y-1 text-[13px]">
            {(
              [
                { id: "General", icon: Settings },
                { id: "Audio", icon: Volume2 },
                { id: "Video", icon: Video },
                { id: "Chat", icon: MessageSquare },
                { id: "My account", icon: User },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`w-full px-3 py-2 rounded-[8px] flex items-center gap-2.5 text-left cursor-pointer ${
                    tab === item.id
                      ? "bg-[#0d6bde] text-white font-medium"
                      : "text-[#222325] hover:bg-[#f1f4f6]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.id}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex-1 overflow-y-auto zm-scroll p-6 text-[13px] space-y-5">
            {tab === "General" && (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold">Always join from browser</p>
                    <p className="text-[12px] text-[#686f79]">
                      Skip the Zoom App launcher web page and join directly in the browser
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={alwaysJoinBrowser}
                    onChange={onToggleAlwaysJoinBrowser}
                    className="accent-[#0d6bde] w-4 h-4 mt-1"
                  />
                </div>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="checkbox" className="accent-[#0d6bde] w-4 h-4" />
                  <span>Automatically receive a call when a scheduled meeting starts</span>
                </label>
              </>
            )}

            {tab === "Audio" && (
              <div className="space-y-4">
                <div>
                  <p className="font-semibold mb-1.5">Speaker</p>
                  <select className="w-full h-9 px-3 rounded-[8px] border border-[#c1c6ce] bg-white">
                    <option>Default - SAMSUNG (Intel(R) Display Audio)</option>
                  </select>
                </div>
                <div>
                  <p className="font-semibold mb-1.5">Microphone</p>
                  <select className="w-full h-9 px-3 rounded-[8px] border border-[#c1c6ce] bg-white">
                    <option>Default - Microphone Array (Realtek Audio)</option>
                  </select>
                </div>
              </div>
            )}

            {tab === "Video" && (
              <div className="space-y-4">
                <div className="h-36 rounded-[10px] bg-[#1a1a1c] flex flex-col items-center justify-center text-white gap-2">
                  <ZoomUserAvatar size="lg" />
                  <span className="text-[11.5px] text-white/75">
                    Integrated Webcam Preview
                  </span>
                </div>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="checkbox" defaultChecked className="accent-[#0d6bde]" />
                  <span>Turn off my video when joining a meeting</span>
                </label>
              </div>
            )}

            {tab === "Chat" && (
              <div className="space-y-4">
                <p className="font-semibold">Appearance theme</p>
                <div className="flex gap-2">
                  {["Classic", "Bloom", "Agave", "Rose"].map((theme) => (
                    <button
                      key={theme}
                      type="button"
                      onClick={() => setSkinTheme(theme)}
                      className={`px-3 py-1.5 rounded-[8px] border cursor-pointer ${
                        skinTheme === theme
                          ? "border-[#0d6bde] bg-[#ecf4fd] text-[#0d6bde] font-medium"
                          : "border-[#dfe3e8]"
                      }`}
                    >
                      {theme}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {tab === "My account" && (
              <div className="space-y-4">
                <div className="flex items-center gap-3.5">
                  <ZoomUserAvatar size="lg" />
                  <div>
                    <h3 className="text-[16px] font-semibold">{ZOOM_USER.name}</h3>
                    <p className="text-[12.5px] text-[#686f79]">
                      {ZOOM_USER.email} · Signed in via Google
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onUpgrade();
                  }}
                  className="h-9 px-4 rounded-[8px] bg-[#0d6bde] text-white font-medium cursor-pointer"
                >
                  Upgrade to pro
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
