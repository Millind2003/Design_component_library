"use client";

import React, { useState } from "react";
import { CaseStudyView } from "./CaseStudyView";
import { CASE_STUDIES } from "./data";
import { HomeView } from "./HomeView";
import type { ShreeyaProjectSlug } from "./types";

interface ShreeyaAppProps {
  initialProject?: ShreeyaProjectSlug | null;
}

export function ShreeyaApp({ initialProject = null }: ShreeyaAppProps) {
  const [projectSlug, setProjectSlug] = useState<ShreeyaProjectSlug | null>(
    initialProject
  );

  const openProject = (slug: ShreeyaProjectSlug) => {
    setProjectSlug(slug);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0 });
      const url = new URL(window.location.href);
      url.searchParams.set("project", slug);
      window.history.replaceState({}, "", url.toString());
    }
  };

  const goHome = () => {
    setProjectSlug(null);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0 });
      const url = new URL(window.location.href);
      url.searchParams.delete("project");
      window.history.replaceState({}, "", url.toString());
    }
  };

  if (projectSlug && CASE_STUDIES[projectSlug]) {
    return <CaseStudyView study={CASE_STUDIES[projectSlug]} onBack={goHome} />;
  }

  return <HomeView onOpenProject={openProject} />;
}
