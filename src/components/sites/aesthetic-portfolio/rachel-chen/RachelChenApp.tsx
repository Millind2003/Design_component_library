"use client";

import React, { useEffect, useState } from "react";
import { AboutView } from "./AboutView";
import { CaseStudyView } from "./CaseStudyView";
import { FunView } from "./FunView";
import { NotesView } from "./NotesView";
import { RachelShell } from "./RachelShell";
import { WorkView } from "./WorkView";
import type { RachelPageId } from "./types";

interface RachelChenAppProps {
  initialPage?: RachelPageId;
}

export function RachelChenApp({ initialPage = "work" }: RachelChenAppProps) {
  const [page, setPage] = useState<RachelPageId>(initialPage);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(null), 2400);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  return (
    <>
      <RachelShell
        activePage={page}
        onNavigatePage={setPage}
        onShowToast={(msg) => setToastMsg(msg)}
      >
        {page === "work" && (
          <WorkView
            onOpenProject={(p) => setPage(p)}
            onOpenAbout={() => setPage("about")}
          />
        )}
        {page === "fun" && <FunView />}
        {page === "notes" && <NotesView onShowToast={(msg) => setToastMsg(msg)} />}
        {page === "about" && <AboutView />}
        {(page === "openai" || page === "notion" || page === "figma") && (
          <CaseStudyView slug={page} onBackWork={() => setPage("work")} />
        )}
      </RachelShell>

      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-3.5 py-1.5 rounded-[8px] bg-[#32404f] text-white text-[12.5px] shadow-lg pointer-events-none">
          {toastMsg}
        </div>
      )}
    </>
  );
}
