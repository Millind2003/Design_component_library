"use client";

import React, { useState } from "react";
import {
  BarChart3,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Database,
  ExternalLink,
  FolderGit2,
  Grid,
  History,
  Home,
  Image as ImageIcon,
  Layers,
  Plus,
  Search,
  Send,
  Settings,
  Share2,
  Sparkles,
  Upload,
} from "lucide-react";
import {
  ANALYTICS_COUNTRIES,
  ANALYTICS_DAYS,
  ANALYTICS_PAGES,
  ANALYTICS_SOURCES,
  DATA_TABLES,
  OK_ASSETS,
} from "./data";
import type { WorkbenchTab } from "./types";

const SPECTRUM_DISCS = [
  { x: 16, y: 150, rot: -52, scaleX: 0.92, hue: "from-sky-400 via-indigo-500 to-purple-600" },
  { x: 52, y: 105, rot: -38, scaleX: 0.85, hue: "from-cyan-400 via-blue-600 to-violet-700" },
  { x: 98, y: 66, rot: -24, scaleX: 0.72, hue: "from-emerald-400 via-teal-500 to-indigo-600" },
  { x: 152, y: 40, rot: -10, scaleX: 0.45, hue: "from-amber-400 via-rose-500 to-fuchsia-600" },
  { x: 205, y: 34, rot: 4, scaleX: 0.22, hue: "from-orange-400 via-red-500 to-violet-600" },
  { x: 256, y: 42, rot: 14, scaleX: 0.5, hue: "from-pink-500 via-purple-600 to-indigo-700" },
  { x: 308, y: 68, rot: 26, scaleX: 0.75, hue: "from-blue-500 via-cyan-400 to-teal-500" },
  { x: 354, y: 108, rot: 40, scaleX: 0.88, hue: "from-violet-600 via-fuchsia-500 to-amber-400" },
  { x: 392, y: 152, rot: 54, scaleX: 0.94, hue: "from-teal-500 via-blue-600 to-slate-900" },
];

export function AppWorkbench({ onOpenInvite }: { onOpenInvite: () => void }) {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("layers");
  const [activeProject, setActiveProject] = useState<"Relaywave" | "Lumen Studio">("Relaywave");
  const [activeLayer, setActiveLayer] = useState("Hero");
  const [activeDataId, setActiveDataId] = useState("sales");
  const [dataQuery, setDataQuery] = useState("");
  const [techTab, setTechTab] = useState<"Browsers" | "Systems" | "Devices">("Browsers");
  const [rangeLabel, setRangeLabel] = useState("Last 30 days");
  const [extraFrames, setExtraFrames] = useState(0);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<
    Array<{ role: "user" | "assistant"; text: string; bullets?: string[] }>
  >([
    {
      role: "user",
      text: "Relaywave, an edge network that routes around congestion. A light page on a fine grid, one spectrum ribbon arching over a quiet headline.",
    },
    {
      role: "assistant",
      text: "Building it light, on hairline rows and columns, with the ribbon in Corolla Gleam and Switzer type.",
      bullets: [
        "Navigation",
        "Hero and headline",
        "Spectrum ribbon",
        "Live stats band",
      ],
    },
  ]);

  const activeTable =
    DATA_TABLES.find((t) => t.id === activeDataId) ?? DATA_TABLES[1];
  const filteredRows = activeTable.rows.filter((r) =>
    r.some((cell) => cell.toLowerCase().includes(dataQuery.toLowerCase()))
  );

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const q = chatInput.trim();
    if (!q) return;
    setChatMessages((prev) => [
      ...prev,
      { role: "user", text: q },
      {
        role: "assistant",
        text: `Applied "${q}" to Relaywave's live layout and tokens.`,
        bullets: ["Updated responsive tokens", "Verified contrast & type"],
      },
    ]);
    setChatInput("");
  };

  const askTrafficPrompt = (question: string) => {
    setChatMessages((prev) => [
      ...prev,
      { role: "user", text: question },
      {
        role: "assistant",
        text:
          question.includes("Nov 18")
            ? "Visitors spiked 199% on Nov 18 (1,264 unique visitors) driven by a front-page discussion on news.ycombinator.com."
            : "Technical benchmarks showing live route latency from news.ycombinator.com generated 3.1x higher conversion to Free Trial.",
      },
    ]);
  };

  const modeTabs: Array<{ id: WorkbenchTab; label: string }> = [
    { id: "layers", label: "Layers" },
    { id: "canvas", label: "Canvas" },
    { id: "data", label: "Data" },
    { id: "analytics", label: "Analytics" },
  ];

  const baseFrames = [
    "Hero & Spectrum Ribbon",
    "Global Edge PoPs",
    "Predictive Congestion",
    "One-line Config",
    "Live Route Metrics",
    "Enterprise Footer",
  ];
  const allFrames = [
    ...baseFrames,
    ...Array.from({ length: extraFrames }, (_, i) => `Custom Section ${i + 1}`),
  ];

  return (
    <div className="w-full max-w-[1160px] mx-auto px-4 md:px-6 mt-10 md:mt-12">
      {/* Mode Switcher: Layers / Canvas / Data / Analytics */}
      <div
        role="group"
        aria-label="OriginKit Builder mode switcher"
        className="flex flex-wrap items-center gap-1.5 font-ok-sans text-[13.5px] mb-3.5"
      >
        {modeTabs.map((tab, i) => {
          const isActive = activeTab === tab.id;
          return (
            <React.Fragment key={tab.id}>
              {i > 0 ? <span className="text-[#52525b] px-1">/</span> : null}
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#f7f7f7] font-medium"
                    : "text-[#8a8a90] hover:text-[#b7b7b8]"
                }`}
              >
                {tab.label}
              </button>
            </React.Fragment>
          );
        })}
      </div>

      {/* macOS App Frame Shell */}
      <div className="rounded-t-[18px] bg-white/[0.04] border border-white/[0.12] border-b-0 backdrop-blur-md p-2 md:p-2.5 pb-0 shadow-[0_30px_100px_rgba(0,0,0,0.85)]">
        <div className="rounded-t-[12px] bg-[#141416] border border-[#2a2a2d] border-b-0 overflow-hidden text-left">
          {/* Top macOS Window Chrome */}
          <div className="h-11 bg-[#18181b] border-b border-[#26262a] px-3 flex items-center justify-between gap-2 overflow-x-auto">
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="flex items-center gap-1.5 mr-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3a3a3e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#3a3a3e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#3a3a3e]" />
              </div>
              <button
                type="button"
                aria-label="Navigate back"
                className="p-1 text-[#71717a] hover:text-[#e4e4e7] cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Navigate forward"
                className="p-1 text-[#71717a] hover:text-[#e4e4e7] cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <Home className="w-3.5 h-3.5 text-[#8a8a90] mx-1" />

              {/* Open Browser/Site Tabs */}
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => setActiveProject("Relaywave")}
                  className={`inline-flex items-center gap-4 px-3 h-7 rounded-md text-xs font-ok-sans transition-colors cursor-pointer ${
                    activeProject === "Relaywave"
                      ? "bg-[#242428] text-[#f7f7f7] border border-[#343438]"
                      : "text-[#8a8a90] hover:text-[#d4d4d8]"
                  }`}
                >
                  <span>Relaywave</span>
                  <span className="text-[10px] opacity-55">×</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveProject("Lumen Studio")}
                  className={`hidden sm:inline-flex items-center px-3 h-7 rounded-md text-xs font-ok-sans transition-colors cursor-pointer ${
                    activeProject === "Lumen Studio"
                      ? "bg-[#242428] text-[#f7f7f7] border border-[#343438]"
                      : "text-[#8a8a90] hover:text-[#d4d4d8]"
                  }`}
                >
                  Lumen Studio
                </button>
                <span className="px-2 text-[#71717a] text-sm">+</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Git repository sync"
                className="hidden sm:inline-flex items-center justify-center w-7 h-7 rounded-md text-[#b7b7b8] hover:bg-[#242428] cursor-pointer"
              >
                <FolderGit2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onOpenInvite}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 h-7 rounded-md bg-[#222226] border border-[#323236] text-[12px] font-ok-sans text-[#e4e4e7] hover:bg-[#2c2c30] cursor-pointer"
              >
                <Upload className="w-3 h-3" />
                <span>Export</span>
              </button>
              <button
                type="button"
                onClick={onOpenInvite}
                className="inline-flex items-center gap-1.5 px-2.5 h-7 rounded-md bg-[#222226] border border-[#323236] text-[12px] font-ok-sans text-[#e4e4e7] hover:bg-[#2c2c30] cursor-pointer"
              >
                <img
                  src={OK_ASSETS.avatar}
                  alt="Maya Lin"
                  className="w-4 h-4 rounded-full object-cover"
                />
                <Share2 className="w-3 h-3 opacity-75" />
                <span className="hidden sm:inline">Share</span>
              </button>
              <button
                type="button"
                onClick={onOpenInvite}
                className="px-3 h-7 rounded-md bg-[#fcfcfc] hover:bg-[#e4e4e6] text-[#111112] font-ok-sans text-[12px] font-medium cursor-pointer"
              >
                Publish
              </button>
            </div>
          </div>

          {/* App Main 3-Pane Body */}
          <div className="grid grid-cols-1 lg:grid-cols-[44px_minmax(0,1fr)_270px] min-h-[500px] md:min-h-[545px]">
            {/* Far Left Icon Rail */}
            <aside className="hidden lg:flex flex-col items-center justify-between py-3 bg-[#121214] border-r border-[#242428]">
              <div className="flex flex-col items-center gap-2">
                <img src={OK_ASSETS.logo} alt="" className="w-5 h-5 mb-2" />
                {[
                  { id: "layers" as WorkbenchTab, icon: Layers, label: "Layers" },
                  { id: "canvas" as WorkbenchTab, icon: Grid, label: "Canvas" },
                  { id: "media" as const, icon: ImageIcon, label: "Media" },
                  { id: "data" as WorkbenchTab, icon: Database, label: "Data" },
                  { id: "analytics" as WorkbenchTab, icon: BarChart3, label: "Analytics" },
                ].map((tool) => {
                  const Icon = tool.icon;
                  const active = tool.id === activeTab;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      aria-label={tool.label}
                      onClick={() => {
                        if (tool.id !== "media") {
                          setActiveTab(tool.id);
                        }
                      }}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                        active
                          ? "bg-[#28282c] text-[#f7f7f7]"
                          : "text-[#71717a] hover:text-[#e4e4e7]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </button>
                  );
                })}
              </div>
              <Settings className="w-4 h-4 text-[#71717a]" />
            </aside>

            {/* Center Workbench View */}
            <div className="bg-[#161618] flex flex-col min-w-0">
              {/* LAYERS VIEW */}
              {activeTab === "layers" ? (
                <div className="grid grid-cols-1 md:grid-cols-[195px_minmax(0,1fr)] flex-1">
                  {/* Layers Sidebar */}
                  <div className="hidden md:flex flex-col border-r border-[#242428] bg-[#141416] p-3 text-xs font-ok-sans">
                    <div className="flex items-center justify-between text-[#f7f7f7] font-medium mb-3">
                      <span>Layers</span>
                      <span className="text-[#71717a]">#</span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-[#8a8a90] mb-1.5">
                      <span>Pages</span>
                      <Plus className="w-3 h-3" />
                    </div>
                    <div className="space-y-0.5 mb-4">
                      {["Home", "Network", "Pricing"].map((page, idx) => (
                        <div
                          key={page}
                          className={`px-2 py-1.5 rounded-md flex items-center gap-2 ${
                            idx === 0
                              ? "bg-[#252529] text-[#f7f7f7] font-medium"
                              : "text-[#8a8a90]"
                          }`}
                        >
                          <span className="w-2.5 h-3 border border-current/40 rounded-[2px]" />
                          <span>{page}</span>
                        </div>
                      ))}
                    </div>

                    <div className="text-[11px] text-[#8a8a90] mb-1.5">Home</div>
                    <div className="space-y-0.5">
                      {[
                        "Hero",
                        "Navigation",
                        "Predictive routing is live",
                        "Built for the Speed of Every...",
                        "Start a Free Trial",
                      ].map((layer, idx) => {
                        const isSel = activeLayer === layer;
                        return (
                          <button
                            key={layer}
                            type="button"
                            onClick={() => setActiveLayer(layer)}
                            className={`w-full text-left px-2 py-1.5 rounded-md truncate cursor-pointer ${
                              idx === 0 ? "font-medium" : "pl-4"
                            } ${
                              isSel
                                ? "bg-[#252529] text-[#f7f7f7]"
                                : "text-[#a1a1aa] hover:text-[#f7f7f7]"
                            }`}
                          >
                            {idx === 0 ? `# ${layer}` : layer}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Embedded Relaywave Site Canvas */}
                  <div className="flex flex-col bg-[#f8f9fb] text-[#111112]">
                    {/* Preview URL Bar */}
                    <div className="h-9 bg-[#1a1a1c] border-b border-[#26262a] px-3 flex items-center justify-center">
                      <div className="w-full max-w-[260px] h-6 rounded-md bg-[#232327] px-2.5 flex items-center justify-between font-ok-mono text-[11px] text-[#d4d4d8]">
                        <span>/</span>
                        <span className="opacity-60">v</span>
                      </div>
                    </div>

                    {/* Relaywave Hero with Fine Grid & Arch Spectrum Discs */}
                    <div
                      className="relative flex-1 p-5 md:p-7 flex flex-col items-center justify-between overflow-hidden"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, rgba(0,0,0,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.045) 1px, transparent 1px)",
                        backgroundSize: "56px 56px",
                      }}
                    >
                      {/* Relaywave Nav */}
                      <div className="w-full flex items-center justify-between text-[11px] font-ok-switzer">
                        <div className="flex items-center gap-1.5 font-semibold text-[#111112]">
                          <span className="w-2.5 h-2.5 rounded-sm bg-[#111112]" />
                          <span>
                            {activeProject === "Relaywave"
                              ? "Relaywave"
                              : "Lumen Studio"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded bg-white border border-black/10 text-[10px]">
                            EN
                          </span>
                          <span className="px-2.5 py-1 rounded bg-[#111112] text-white text-[10px] font-medium">
                            Contact us
                          </span>
                        </div>
                      </div>

                      {/* Arched Spectrum Disc Ribbon */}
                      <div className="relative w-full max-w-[430px] h-[175px] my-2 select-none">
                        {SPECTRUM_DISCS.map((disc, idx) => (
                          <div
                            key={idx}
                            style={{
                              left: `${(disc.x / 425) * 100}%`,
                              top: `${(disc.y / 185) * 100}%`,
                              transform: `translate(-50%, -50%) rotate(${disc.rot}deg) scaleX(${disc.scaleX})`,
                            }}
                            className={`absolute w-11 h-24 md:w-12 md:h-28 rounded-full bg-gradient-to-br ${disc.hue} shadow-md border border-white/25`}
                          />
                        ))}
                      </div>

                      {/* Relaywave Headline */}
                      <div className="text-center max-w-[340px] pb-2">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-white border border-black/10 font-ok-switzer text-[10px] mb-3 shadow-xs">
                          <span className="px-1 rounded bg-[#111112] text-white text-[9px] font-semibold">
                            New
                          </span>
                          <span>Predictive routing is live &rsaquo;</span>
                        </span>
                        <h3 className="font-ok-switzer font-medium text-[28px] md:text-[34px] leading-[1.06] tracking-[-0.03em] text-[#111112] mb-2">
                          Built for the Speed of Every Request
                        </h3>
                        <p className="font-ok-switzer text-[11px] text-[#52525b] leading-relaxed mb-4">
                          An edge network that routes around congestion in real time to cut latency across 310 cities.
                        </p>
                        <div className="flex items-center justify-center gap-2">
                          <span className="px-3.5 py-1.5 rounded bg-[#111112] text-white font-ok-switzer text-[11px] font-medium">
                            Start a Free Trial
                          </span>
                          <span className="px-3.5 py-1.5 rounded bg-white border border-black/15 font-ok-switzer text-[11px] font-medium">
                            See the network map
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* CANVAS MULTI-FRAME VIEW */}
              {activeTab === "canvas" ? (
                <div className="flex-1 flex flex-col p-4 bg-[#141416]">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#242428]">
                    <span className="font-ok-sans text-xs font-medium text-[#f7f7f7]">
                      Canvas · {allFrames.length} frames
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setExtraFrames((n) => n + 1)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#232327] hover:bg-[#2d2d32] border border-[#343438] text-[11px] font-ok-sans text-[#f7f7f7] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add frame</span>
                      </button>
                      <button
                        type="button"
                        onClick={onOpenInvite}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#1f1f23] border border-[#323236] text-[11px] font-ok-sans text-[#b7b7b8] cursor-pointer"
                      >
                        <Upload className="w-3 h-3" />
                        <span>Import</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                    {allFrames.map((frame, idx) => (
                      <button
                        key={`${frame}-${idx}`}
                        type="button"
                        onClick={() => setActiveTab("layers")}
                        className="group text-left rounded-xl bg-[#f8f9fb] text-[#111112] border border-[#2c2c30] overflow-hidden hover:ring-2 hover:ring-[#ffad2f] transition-all cursor-pointer"
                      >
                        <div className="bg-[#1c1c20] text-[#b7b7b8] px-2.5 py-1 text-[10px] font-ok-mono flex items-center justify-between">
                          <span>0{idx + 1} · {frame}</span>
                          <span>1440px</span>
                        </div>
                        <div className="p-3 h-28 flex flex-col justify-between bg-gradient-to-br from-white to-slate-100">
                          <div className="flex gap-1">
                            <span className="h-1.5 w-8 rounded-full bg-indigo-500/70" />
                            <span className="h-1.5 w-4 rounded-full bg-amber-400/80" />
                          </div>
                          <div>
                            <div className="font-ok-switzer font-semibold text-xs leading-tight mb-1">
                              {frame}
                            </div>
                            <div className="h-2 w-3/4 rounded bg-slate-200 mb-1" />
                            <div className="h-2 w-1/2 rounded bg-slate-200" />
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* DATA SPREADSHEET VIEW */}
              {activeTab === "data" ? (
                <div className="grid grid-cols-1 md:grid-cols-[185px_minmax(0,1fr)] flex-1">
                  <div className="border-b md:border-b-0 md:border-r border-[#242428] bg-[#141416] p-3">
                    <div className="flex items-center justify-between font-ok-sans text-xs font-medium text-[#f7f7f7] mb-3">
                      <span>Data</span>
                      <span className="text-[#71717a]">{DATA_TABLES.length}</span>
                    </div>
                    <div className="space-y-1">
                      {DATA_TABLES.map((t) => {
                        const selected = t.id === activeTable.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setActiveDataId(t.id)}
                            className={`w-full px-2.5 py-2 rounded-lg text-xs font-ok-sans flex items-center justify-between cursor-pointer ${
                              selected
                                ? "bg-[#252529] text-[#f7f7f7] font-medium"
                                : "text-[#8a8a90] hover:text-[#e4e4e7]"
                            }`}
                          >
                            <span>{t.name}</span>
                            <span className="font-ok-mono text-[11px] opacity-75">
                              {t.count.toLocaleString()}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col min-w-0 bg-[#18181b]">
                    <div className="px-3 py-2.5 border-b border-[#242428] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-1 rounded bg-[#232327] text-[11px] font-ok-sans text-[#b7b7b8]">
                          Height: Medium
                        </span>
                        <div className="relative">
                          <Search className="w-3 h-3 text-[#71717a] absolute left-2.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={dataQuery}
                            onChange={(e) => setDataQuery(e.target.value)}
                            placeholder="Filter rows..."
                            className="h-7 pl-7 pr-2.5 rounded-md bg-[#121214] border border-[#2a2a2d] font-ok-sans text-xs text-[#f7f7f7] placeholder:text-[#66666e] focus:outline-none focus:border-[#ffad2f]"
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onOpenInvite}
                        className="px-2.5 h-7 rounded-md bg-[#232327] border border-[#323236] text-[11px] font-ok-sans text-[#e4e4e7] cursor-pointer"
                      >
                        Import CSV
                      </button>
                    </div>

                    <div className="overflow-x-auto flex-1">
                      <table className="w-full text-left border-collapse font-ok-sans text-xs">
                        <thead>
                          <tr className="border-b border-[#26262a] bg-[#141416] text-[#8a8a90]">
                            {activeTable.columns.map((col) => (
                              <th key={col} className="py-2.5 px-3 font-medium">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {filteredRows.map((row, idx) => (
                            <tr
                              key={idx}
                              className="border-b border-[#222226] text-[#d4d4d8] hover:bg-white/[0.03]"
                            >
                              {row.map((cell, ci) => (
                                <td key={ci} className="py-2.5 px-3 whitespace-nowrap">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* ANALYTICS TELEMETRY VIEW */}
              {activeTab === "analytics" ? (
                <div className="flex-1 p-4 space-y-4 bg-[#141416] overflow-y-auto max-h-[545px]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-ok-sans font-medium text-sm text-[#f7f7f7]">
                        Analytics
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#1f1f23] border border-[#2c2c30] font-ok-mono text-[11px] text-[#b7b7b8]">
                        <span>relaywave.originkit.site</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-ok-sans text-xs text-[#4ade80]">
                        <span className="w-2 h-2 rounded-full bg-[#4ade80]" />
                        <span>6 online</span>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setRangeLabel((r) =>
                          r === "Last 30 days" ? "Last 7 days" : "Last 30 days"
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1f1f23] border border-[#2e2e32] font-ok-sans text-xs text-[#e4e4e7] cursor-pointer"
                    >
                      <span>{rangeLabel}</span>
                      <ChevronDown className="w-3.5 h-3.5 opacity-65" />
                    </button>
                  </div>

                  {/* Line Chart */}
                  <div className="rounded-xl bg-[#18181b] border border-[#26262a] p-3.5">
                    <svg viewBox="0 0 600 120" className="w-full h-24 overflow-visible">
                      <defs>
                        <linearGradient id="okChartFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
                          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 95 L55 88 L110 92 L165 65 L220 84 L275 82 L330 8 L385 78 L440 42 L495 72 L550 86 L600 84 L600 115 L0 115 Z"
                        fill="url(#okChartFill)"
                      />
                      <path
                        d="M0 95 L55 88 L110 92 L165 65 L220 84 L275 82 L330 8 L385 78 L440 42 L495 72 L550 86 L600 84"
                        fill="none"
                        stroke="#f7f7f7"
                        strokeWidth="1.6"
                      />
                      <line
                        x1="330"
                        y1="0"
                        x2="330"
                        y2="115"
                        stroke="#8a8a90"
                        strokeDasharray="3 3"
                      />
                    </svg>
                    <div className="flex justify-between font-ok-mono text-[10px] text-[#71717a] mt-1">
                      {ANALYTICS_DAYS.filter((_, i) => i % 2 === 0).map((d) => (
                        <span
                          key={d.date}
                          className={
                            d.date === "Nov 18"
                              ? "px-1.5 py-0.5 rounded bg-[#27272a] text-[#f7f7f7]"
                              : undefined
                          }
                        >
                          {d.date}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Spike Callout & Country Mix */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div className="rounded-xl bg-[#18181b] border border-[#26262a] p-4 space-y-2">
                      <div className="font-ok-sans text-xs text-[#8a8a90]">
                        Wednesday, Nov 18 · 15 days ago
                      </div>
                      <div className="font-ok-sans text-2xl font-semibold text-[#f7f7f7]">
                        Visitors 1,264
                      </div>
                      <p className="font-ok-sans text-xs text-[#a1a1aa]">
                        199% more than usual. Most came from{" "}
                        <span className="text-[#f7f7f7] underline">
                          news.ycombinator.com
                        </span>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => askTrafficPrompt("What happened on Nov 18?")}
                        className="mt-1 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#232327] border border-[#343438] font-ok-sans text-[11px] text-[#ffad2f] hover:bg-[#2c2c32] cursor-pointer"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Explain Nov 18 spike in AI chat</span>
                      </button>
                    </div>

                    <div className="rounded-xl bg-[#18181b] border border-[#26262a] p-4 space-y-2">
                      <div className="font-ok-sans text-xs font-medium text-[#f7f7f7] mb-1">
                        Countries &amp; Share
                      </div>
                      {ANALYTICS_COUNTRIES.slice(0, 4).map((c) => (
                        <div key={c.country} className="space-y-1">
                          <div className="flex justify-between text-[11px] font-ok-sans">
                            <span className="text-[#d4d4d8]">{c.country}</span>
                            <span className="font-ok-mono text-[#8a8a90]">{c.share}</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-[#26262a] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#fd5a1e]"
                              style={{ width: `${c.pct * 2}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pages / Sources / Technology */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
                    <div className="rounded-xl bg-[#18181b] border border-[#26262a] p-3.5">
                      <div className="font-ok-sans font-medium text-[#f7f7f7] mb-2">
                        Top pages
                      </div>
                      {ANALYTICS_PAGES.map((p) => (
                        <div
                          key={p.path}
                          className="flex justify-between py-1 text-[11px] text-[#b7b7b8]"
                        >
                          <span className="font-ok-mono">{p.path}</span>
                          <span>{p.views}</span>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-xl bg-[#18181b] border border-[#26262a] p-3.5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-ok-sans font-medium text-[#f7f7f7]">
                          Top sources · {techTab}
                        </span>
                        <div className="flex gap-1">
                          {(["Browsers", "Systems", "Devices"] as const).map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setTechTab(t)}
                              className={`px-1.5 py-0.5 rounded text-[10px] cursor-pointer ${
                                techTab === t
                                  ? "bg-[#2c2c30] text-[#f7f7f7]"
                                  : "text-[#71717a]"
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                      {ANALYTICS_SOURCES.map((s) => (
                        <div
                          key={s.source}
                          className="flex justify-between py-1 text-[11px] text-[#b7b7b8]"
                        >
                          <span>{s.source}</span>
                          <span>{s.visits}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Right AI Chat Rail */}
            <aside className="bg-[#121214] border-t lg:border-t-0 lg:border-l border-[#242428] flex flex-col justify-between p-3.5 min-h-[290px]">
              <div>
                <div className="flex items-center justify-between text-xs font-ok-sans pb-3 mb-3 border-b border-[#222226]">
                  <span className="font-medium text-[#f7f7f7]">
                    {activeProject} page
                  </span>
                  <div className="flex items-center gap-2 text-[#8a8a90]">
                    <Plus className="w-3.5 h-3.5" />
                    <History className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                  {chatMessages.map((msg, idx) =>
                    msg.role === "user" ? (
                      <div
                        key={idx}
                        className="rounded-xl bg-[#202024] border border-[#2d2d32] p-3 font-ok-sans text-[12px] leading-relaxed text-[#f7f7f7]"
                      >
                        {msg.text}
                      </div>
                    ) : (
                      <div key={idx} className="space-y-2 text-[12px] font-ok-sans">
                        <div className="inline-flex items-center gap-1.5 text-[#fd5a1e] font-medium">
                          <span>&#10035;</span>
                          <span>Claude</span>
                        </div>
                        <p className="text-[#d4d4d8] leading-relaxed">{msg.text}</p>
                        {msg.bullets ? (
                          <ul className="space-y-1 text-[#a1a1aa]">
                            {msg.bullets.map((b) => (
                              <li key={b} className="flex items-center gap-1.5">
                                <Check className="w-3.5 h-3.5 text-[#4ade80] shrink-0" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="pt-3 mt-3 border-t border-[#222226] space-y-2">
                {activeTab === "analytics" ? (
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1 font-ok-sans text-[11px] text-[#8a8a90]">
                      <Sparkles className="w-3 h-3" />
                      <span>Ask about your traffic</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        askTrafficPrompt("How do I get another day like my best one?")
                      }
                      className="w-full text-left px-2.5 py-1.5 rounded-lg bg-[#1c1c20] border border-[#2c2c30] text-[11px] font-ok-sans text-[#d4d4d8] hover:border-[#ffad2f] cursor-pointer"
                    >
                      How do I get another day like my best one?
                    </button>
                  </div>
                ) : null}

                <form onSubmit={handleSendChat} className="relative">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Describe a change to the page"
                    aria-label="Describe a change to the page"
                    className="w-full h-10 rounded-xl bg-[#1a1a1d] border border-[#2c2c30] pl-3 pr-9 font-ok-sans text-xs text-[#f7f7f7] placeholder:text-[#71717a] focus:outline-none focus:border-[#ffad2f]"
                  />
                  <button
                    type="submit"
                    aria-label="Send instruction"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md bg-[#28282c] text-[#f7f7f7] flex items-center justify-center hover:bg-[#fd5a1e] transition-colors cursor-pointer"
                  >
                    <Send className="w-3 h-3" />
                  </button>
                </form>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
