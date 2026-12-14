"use client";

import React, { useEffect, useState } from "react";
import { HomeSections } from "./HomeSections";
import {
  InviteModal,
  OriginKitFooter,
  OriginKitHeader,
} from "./OriginKitShell";

export function OriginKitApp() {
  const [inviteOpen, setInviteOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setInviteOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="ok-root min-h-screen flex flex-col overflow-x-clip">
      <OriginKitHeader onOpenInvite={() => setInviteOpen(true)} />
      <main className="flex-1">
        <HomeSections onOpenInvite={() => setInviteOpen(true)} />
      </main>
      <OriginKitFooter />
      <InviteModal open={inviteOpen} onClose={() => setInviteOpen(false)} />
    </div>
  );
}
