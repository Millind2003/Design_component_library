"use client";

import React, { useRef, useState } from "react";
import {
  ChevronDown,
  FileSpreadsheet,
  FileText,
  Folder,
  FolderOpen,
  LayoutTemplate,
  Plus,
  Search,
  Sparkles,
  Star,
  Table2,
  X,
} from "lucide-react";
import { LARK_DOC_TEMPLATES, LARK_DOCS_ITEMS } from "./data";
import type { LarkDocItem, LarkScreen } from "./types";

interface DocsViewProps {
  screen: LarkScreen;
  onShowToast: (msg: string) => void;
}

export function DocsView({ screen, onShowToast }: DocsViewProps) {
  const [section, setSection] = useState<"home" | "me">(
    screen === "drive" ? "me" : "home"
  );
  const [items, setItems] = useState<LarkDocItem[]>(LARK_DOCS_ITEMS);
  const [newMenuOpen, setNewMenuOpen] = useState(false);
  const [templatesOpen, setTemplatesOpen] = useState(screen === "templates");
  const [query, setQuery] = useState("");
  const docSeq = useRef(20);

  const handleCreateDoc = (type: LarkDocItem["type"], titlePrefix: string) => {
    docSeq.current += 1;
    setItems((prev) => [
      {
        id: `doc-${docSeq.current}`,
        name: `${titlePrefix} #${docSeq.current}`,
        type,
        owner: "Millind Sinha",
        updatedAt: "Just now",
        location: "My Space",
      },
      ...prev,
    ]);
    setNewMenuOpen(false);
    onShowToast(`Created new ${type} in My Space`);
  };

  const filteredItems = items.filter((item) => {
    const matchesQ =
      !query.trim() || item.name.toLowerCase().includes(query.toLowerCase());
    if (!matchesQ) return false;
    if (section === "me") return item.location === "My Space";
    return true;
  });

  const renderDocIcon = (type: LarkDocItem["type"]) => {
    if (type === "Folder") return <Folder className="w-4 h-4 text-[#f5a623]" />;
    if (type === "Sheet") return <FileSpreadsheet className="w-4 h-4 text-[#0b875b]" />;
    if (type === "Bitable") return <Table2 className="w-4 h-4 text-[#7c3aed]" />;
    return <FileText className="w-4 h-4 text-[#1456f0]" />;
  };

  return (
    <div className="flex-1 min-h-0 bg-[#ffffff] text-[#1f2329] flex overflow-hidden relative">
      {/* Left Docs Sidebar (#f5f6f7) */}
      <aside className="hidden sm:flex w-[224px] shrink-0 bg-[#f5f6f7] border-r border-[#dee0e3] p-3 flex-col gap-3">
        <div className="px-2 py-1 flex items-center justify-between">
          <span className="text-[15px] font-semibold">Lark Docs</span>
        </div>

        {/* + New Blue Button */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setNewMenuOpen((p) => !p)}
            className="w-full h-9 rounded-[8px] bg-[#1456f0] hover:bg-[#0e44c7] text-white text-[13.5px] font-medium flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          {newMenuOpen && (
            <div className="absolute left-0 top-10 w-52 rounded-[8px] bg-white border border-[#dee0e3] shadow-xl py-1.5 text-[13px] z-30">
              <button
                type="button"
                onClick={() => handleCreateDoc("Doc", "Untitled Document")}
                className="w-full px-3 py-2 text-left hover:bg-[#f5f6f7] flex items-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#1456f0]" /> New Docs
              </button>
              <button
                type="button"
                onClick={() => handleCreateDoc("Bitable", "Project Base")}
                className="w-full px-3 py-2 text-left hover:bg-[#f5f6f7] flex items-center gap-2 cursor-pointer"
              >
                <Table2 className="w-4 h-4 text-[#7c3aed]" /> New Base (Bitable)
              </button>
              <button
                type="button"
                onClick={() => handleCreateDoc("Folder", "New Folder")}
                className="w-full px-3 py-2 text-left hover:bg-[#f5f6f7] flex items-center gap-2 cursor-pointer"
              >
                <Folder className="w-4 h-4 text-[#f5a623]" /> New Folder
              </button>
            </div>
          )}
        </div>

        <nav className="space-y-1 text-[13px]">
          <button
            type="button"
            onClick={() => setSection("home")}
            className={`w-full px-3 py-2 rounded-[6px] flex items-center gap-2.5 text-left cursor-pointer ${
              section === "home"
                ? "bg-[#e8effd] text-[#1456f0] font-medium"
                : "text-[#1f2329] hover:bg-[#ebedf0]"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Home</span>
          </button>
          <button
            type="button"
            onClick={() => setSection("me")}
            className={`w-full px-3 py-2 rounded-[6px] flex items-center gap-2.5 text-left cursor-pointer ${
              section === "me"
                ? "bg-[#e8effd] text-[#1456f0] font-medium"
                : "text-[#1f2329] hover:bg-[#ebedf0]"
            }`}
          >
            <FolderOpen className="w-4 h-4" />
            <span>My Space</span>
          </button>
          <button
            type="button"
            onClick={() => setTemplatesOpen(true)}
            className="w-full px-3 py-2 rounded-[6px] flex items-center gap-2.5 text-left text-[#1f2329] hover:bg-[#ebedf0] cursor-pointer"
          >
            <LayoutTemplate className="w-4 h-4" />
            <span>Templates</span>
          </button>
        </nav>
      </aside>

      {/* Docs Main Area */}
      <div className="flex-1 min-w-0 flex flex-col bg-[#ffffff]">
        <header className="h-14 px-6 border-b border-[#dee0e3] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <h1 className="text-[16px] font-semibold">
              {section === "me" ? "My Space" : "Home · Quick Access"}
            </h1>
            <button
              type="button"
              onClick={() => setTemplatesOpen(true)}
              className="sm:hidden px-2.5 py-1 rounded border border-[#dee0e3] text-[12px]"
            >
              Templates
            </button>
          </div>
          <div className="flex items-center gap-2 bg-[#f5f6f7] border border-[#dee0e3] rounded-[6px] px-3 py-1.5 w-64">
            <Search className="w-3.5 h-3.5 text-[#646a73]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search files & folders"
              className="bg-transparent text-[12.5px] outline-none w-full"
            />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto lk-scroll p-6 space-y-6">
          {/* Quick Template Cards on Home */}
          {section === "home" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {LARK_DOC_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setTemplatesOpen(true)}
                  className="p-3.5 rounded-[10px] border border-[#dee0e3] hover:border-[#1456f0] bg-[#f8f9fa] hover:bg-[#ffffff] text-left transition cursor-pointer"
                >
                  <span
                    className="inline-block px-2 py-0.5 rounded text-[10.5px] font-medium text-white mb-2"
                    style={{ backgroundColor: tpl.accent }}
                  >
                    {tpl.category}
                  </span>
                  <p className="text-[13.5px] font-semibold text-[#1f2329] truncate">
                    {tpl.title}
                  </p>
                  <p className="text-[12px] text-[#646a73] mt-1 line-clamp-2">
                    {tpl.description}
                  </p>
                </button>
              ))}
            </div>
          )}

          {/* File Table */}
          <div className="rounded-[10px] border border-[#dee0e3] overflow-hidden">
            <table className="w-full text-left text-[13px]">
              <thead className="bg-[#f8f9fa] border-b border-[#dee0e3] text-[#646a73] text-[12px]">
                <tr>
                  <th className="py-2.5 px-4 font-medium">Name</th>
                  <th className="py-2.5 px-4 font-medium">Owner</th>
                  <th className="py-2.5 px-4 font-medium">Location</th>
                  <th className="py-2.5 px-4 font-medium text-right">Last Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#dee0e3]">
                {filteredItems.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => onShowToast(`Opened "${item.name}"`)}
                    className="hover:bg-[#f5f6f7] transition-colors cursor-pointer"
                  >
                    <td className="py-3 px-4 flex items-center gap-2.5 font-medium">
                      {renderDocIcon(item.type)}
                      <span>{item.name}</span>
                      {item.starred && (
                        <Star className="w-3.5 h-3.5 text-[#f5a623] fill-[#f5a623]" />
                      )}
                    </td>
                    <td className="py-3 px-4 text-[#646a73]">{item.owner}</td>
                    <td className="py-3 px-4 text-[#646a73]">{item.location}</td>
                    <td className="py-3 px-4 text-right text-[#646a73]">
                      {item.updatedAt}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Templates Gallery Modal */}
      {templatesOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="w-full max-w-[680px] rounded-[12px] bg-white border border-[#dee0e3] shadow-2xl overflow-hidden text-[#1f2329]">
            <div className="h-12 px-5 border-b border-[#dee0e3] flex items-center justify-between">
              <h2 className="text-[15px] font-semibold">Lark Docs Templates</h2>
              <button
                type="button"
                onClick={() => setTemplatesOpen(false)}
                className="p-1 rounded hover:bg-[#f5f6f7] text-[#646a73] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {LARK_DOC_TEMPLATES.map((tpl) => (
                <div
                  key={tpl.id}
                  className="rounded-[10px] border border-[#dee0e3] p-4 flex flex-col justify-between gap-3 bg-[#f8f9fa]"
                >
                  <div>
                    <span
                      className="inline-block px-2 py-0.5 rounded text-[10.5px] font-medium text-white mb-2"
                      style={{ backgroundColor: tpl.accent }}
                    >
                      {tpl.category}
                    </span>
                    <h3 className="text-[14px] font-semibold">{tpl.title}</h3>
                    <p className="text-[12.5px] text-[#646a73] mt-1">
                      {tpl.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      handleCreateDoc("Doc", tpl.title);
                      setTemplatesOpen(false);
                    }}
                    className="h-8 rounded-[6px] bg-[#1456f0] hover:bg-[#0e44c7] text-white text-[12.5px] font-medium cursor-pointer"
                  >
                    Use Template
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
