"use client";

import React, { useState } from "react";
import { Building2, Mail, ShieldCheck, UserPlus, Users } from "lucide-react";
import { LARK_CONTACTS } from "./data";
import { LarkAvatarCircle } from "./icons";

interface ContactsViewProps {
  onShowToast: (msg: string) => void;
}

export function ContactsView({ onShowToast }: ContactsViewProps) {
  const [selectedDept, setSelectedDept] = useState("All");

  const filtered = LARK_CONTACTS.filter(
    (c) => selectedDept === "All" || c.department === selectedDept
  );

  return (
    <div className="flex-1 min-h-0 bg-[#1a1a1a] text-[#ebebeb] flex overflow-hidden">
      {/* Left Contacts Directory */}
      <aside className="hidden sm:flex w-[240px] shrink-0 bg-[#222222] border-r border-white/10 p-3 flex-col gap-1.5">
        <p className="px-2.5 py-1.5 text-[12px] font-semibold text-[#a6a6a6] uppercase">
          Organization Contacts
        </p>
        {["All", "Engineering & Design", "Bots & Automation"].map((dept) => (
          <button
            key={dept}
            type="button"
            onClick={() => setSelectedDept(dept)}
            className={`px-3 py-2 rounded-[6px] text-left text-[13px] flex items-center gap-2 cursor-pointer ${
              selectedDept === dept
                ? "bg-[rgba(76,136,255,0.16)] text-[#4c88ff] font-medium"
                : "text-[#ebebeb]/85 hover:bg-[#292929]"
            }`}
          >
            {dept === "All" ? (
              <Building2 className="w-4 h-4 shrink-0" />
            ) : (
              <Users className="w-4 h-4 shrink-0" />
            )}
            <span className="truncate">{dept}</span>
          </button>
        ))}
      </aside>

      {/* Main Directory List */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-14 px-6 border-b border-white/10 bg-[#222222] flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-[16px] font-semibold">Organization Directory</h1>
            <p className="text-[12px] text-[#a6a6a6]">
              Millind&apos;s Workspace · {filtered.length} members
            </p>
          </div>
          <button
            type="button"
            onClick={() => onShowToast("Invite dialog: Share organization invite link")}
            className="h-8 px-3.5 rounded-[6px] bg-[#3370eb] hover:bg-[#2860d8] text-white text-[12.5px] font-medium flex items-center gap-1.5 cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Add Organization Member</span>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto lk-scroll p-6 grid grid-cols-1 lg:grid-cols-2 gap-4 content-start">
          {filtered.map((member) => (
            <div
              key={member.id}
              className="rounded-[10px] bg-[#222222] border border-[#434343]/70 p-4 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <LarkAvatarCircle size="lg" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-[14.5px] font-semibold truncate">
                      {member.name}
                    </h2>
                    {member.isPrimaryAdmin && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#3370eb]/20 text-[#4c88ff] text-[11px] font-medium">
                        <ShieldCheck className="w-3 h-3" />
                        Primary administrator
                      </span>
                    )}
                  </div>
                  <p className="text-[12.5px] text-[#a6a6a6] mt-0.5">
                    {member.role} · {member.department}
                  </p>
                  <p className="text-[12px] text-[#757575] flex items-center gap-1 mt-1">
                    <Mail className="w-3 h-3" /> {member.email}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
