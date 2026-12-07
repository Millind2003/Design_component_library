"use client";

import React, { useEffect, useState } from "react";
import { NavAboutIcon, NavHomeIcon, NavWorkIcon } from "./icons";

interface FloatingPillNavProps {
  onScrollTo: (sectionId: string) => void;
}

export function FloatingPillNav({ onScrollTo }: FloatingPillNavProps) {
  const [active, setActive] = useState<"hero" | "projects" | "about-section">("hero");
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let prevY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 220 && y > prevY + 4) {
        setHidden(true);
      } else if (y < prevY - 4 || y < 140) {
        setHidden(false);
      }
      prevY = y;

      const aboutEl = document.getElementById("sd-about-section");
      const projectsEl = document.getElementById("sd-projects");
      if (aboutEl && aboutEl.getBoundingClientRect().top < window.innerHeight * 0.55) {
        setActive("about-section");
      } else if (projectsEl && projectsEl.getBoundingClientRect().top < window.innerHeight * 0.55) {
        setActive("projects");
      } else {
        setActive("hero");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items: Array<{
    id: "hero" | "projects" | "about-section";
    label: string;
    icon: React.ReactNode;
  }> = [
    { id: "hero", label: "Home", icon: <NavHomeIcon size={17} /> },
    { id: "projects", label: "Work", icon: <NavWorkIcon size={17} /> },
    { id: "about-section", label: "About", icon: <NavAboutIcon size={16} /> },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className={`fixed top-5 left-1/2 -translate-x-1/2 z-40 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        hidden ? "-translate-y-24 opacity-0 pointer-events-none" : "translate-y-0 opacity-100"
      }`}
    >
      <div
        className="flex items-center gap-6 px-5 py-2.5 rounded-[18px] bg-[#696966]/78 backdrop-blur-md border border-white/15"
        style={{
          boxShadow: "0 8px 28px rgba(0, 0, 0, 0.14)",
        }}
      >
        {items.map((item) => {
          const isCurrent = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onScrollTo(`sd-${item.id}`)}
              className={`group flex flex-col items-center gap-1.5 bg-transparent border-0 p-0 cursor-pointer transition-colors duration-200 ${
                isCurrent ? "text-[#FAFAFA]" : "text-[#FAFAFA]/65 hover:text-[#FAFAFA]"
              }`}
            >
              <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
                {item.icon}
              </span>
              <span className="text-[13px] sm:text-[14px] font-normal leading-none tracking-[-0.01em]">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
