"use client";

import React, { useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

interface CaseStudyViewProps {
  slug: "openai" | "notion" | "figma";
  onBackWork: () => void;
}

function CaseFigure({
  caption,
  bg = "neutral",
  bgImage,
  children,
}: {
  caption?: string;
  bg?: "neutral" | "gray" | "blue" | "image";
  bgImage?: string;
  children: React.ReactNode;
}) {
  const bgClass =
    bg === "blue"
      ? "bg-[#E2F1F4]"
      : bg === "gray"
        ? "bg-[#F7F7F7]"
        : "bg-[#32404f]/[0.04]";

  return (
    <figure className="my-7">
      <div
        className={`relative p-5 sm:p-8 ${bgClass} overflow-hidden shadow-[inset_0_0_0_1px_rgba(55,74,95,0.1)]`}
        style={
          bg === "image" && bgImage
            ? {
                backgroundImage: `url(${bgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        <div className="rounded-xl overflow-hidden bg-white/80 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.06)]">
          {children}
        </div>
      </div>
      {caption && (
        <figcaption className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45 mt-2.5">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function ControlledVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  const replay = () => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
    setPaused(false);
  };

  return (
    <div className="relative group">
      <video
        ref={ref}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-auto block"
      />
      <div className="absolute right-3 bottom-3 flex items-center gap-1.5 opacity-85 group-hover:opacity-100">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={paused ? "Play video" : "Pause video"}
          className="p-1.5 rounded-full bg-white/90 text-[#32404f] shadow-xs hover:bg-white"
        >
          {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>
        <button
          type="button"
          onClick={replay}
          aria-label="Replay video"
          className="p-1.5 rounded-full bg-white/90 text-[#32404f] shadow-xs hover:bg-white"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export function CaseStudyView({ slug, onBackWork }: CaseStudyViewProps) {
  const [activeOutline, setActiveOutline] = useState("overview");
  const [notionSlide, setNotionSlide] = useState(0);

  const outlineMap: Record<typeof slug, { id: string; label: string; indent?: boolean }[]> = {
    openai: [
      { id: "overview", label: "Overview" },
      { id: "solution", label: "Solution" },
      { id: "core-flows", label: "Core Flows" },
      { id: "research", label: "Research" },
      { id: "form-factors", label: "Exploring Form Factors" },
      { id: "reflection", label: "Reflection" },
    ],
    notion: [
      { id: "overview", label: "Overview" },
      { id: "capturing-inputs", label: "Capturing setup inputs" },
      { id: "connections", label: "Connections", indent: true },
      { id: "communicating-edits", label: "Communicating edits" },
      { id: "solution", label: "Solution", indent: true },
      { id: "reflection", label: "Reflection" },
    ],
    figma: [
      { id: "overview", label: "Overview" },
      { id: "problem", label: "Problem" },
      { id: "principles", label: "Principles around an “idea”" },
      { id: "solution", label: "Solution" },
      { id: "outcome", label: "Outcome" },
    ],
  };

  const titleLabel =
    slug === "openai"
      ? "OpenAI x Hardware"
      : slug === "notion"
        ? "Notion"
        : "Figma";

  const scrollToSection = (id: string) => {
    setActiveOutline(id);
    const el = document.getElementById(`rc-sec-${slug}-${id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="rc-fade-in pt-6 pb-20 lg:grid lg:grid-cols-12 lg:gap-4">
      {/* Left Fixed/Sticky Case Study Breadcrumb & Outline */}
      <aside className="lg:col-span-3 mb-8 lg:mb-0">
        <div className="lg:sticky lg:top-6 space-y-10">
          <div className="flex items-center gap-1.5 text-[14.5px]">
            <button
              type="button"
              onClick={onBackWork}
              className="text-[#32404f]/45 hover:text-[#e65f2e] transition-colors"
            >
              &larr; Work
            </button>
            <span className="text-[#32404f]/25">/</span>
            <span className="text-[#32404f] font-medium">{titleLabel}</span>
          </div>

          <nav className="hidden lg:flex flex-col gap-2 pt-28 text-[14px]">
            {outlineMap[slug].map((item) => {
              const active = activeOutline === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center gap-2 text-left transition-colors ${
                    item.indent ? "pl-3" : ""
                  } ${
                    active
                      ? "text-[#e65f2e]"
                      : "text-[#32404f]/40 hover:text-[#32404f]"
                  }`}
                >
                  <span
                    className={`w-[5px] h-[5px] bg-[#e65f2e] ${
                      active ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Editorial Column */}
      <article className="lg:col-span-7 space-y-12 text-[15px] leading-[1.6] text-[#32404f]/75">
        {slug === "openai" && (
          <>
            <div className="pt-4">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#32404f]/[0.04]">
                <video
                  src="/sites/rachelchen/projects/openai/openai.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>

              <h1 className="rc-serif text-[32px] xl:text-[36px] leading-[1.15] tracking-[-0.02em] text-[#32404f] mt-8">
                The future of AI &amp; hardware
              </h1>

              <div className="grid grid-cols-3 gap-6 mt-6 pt-5 border-t border-[#32404f]/10 text-[13.5px]">
                <div>
                  <p className="text-[#32404f]/45 mb-1">Collaborators</p>
                  <p className="text-[#32404f]">Emmi Wu</p>
                  <p className="text-[#32404f]">Christina Raganit</p>
                </div>
                <div>
                  <p className="text-[#32404f]/45 mb-1">Timeline</p>
                  <p className="text-[#32404f]">August - September 2025</p>
                </div>
                <div>
                  <p className="text-[#32404f]/45 mb-1">Scope</p>
                  <p className="text-[#32404f]">Product Design</p>
                  <p className="text-[#32404f]">Product Strategy</p>
                </div>
              </div>
            </div>

            <section id={`rc-sec-openai-overview`} className="space-y-4">
              <p className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45">
                Overview
              </p>
              <h2 className="rc-serif text-[26px] leading-[1.2] text-[#32404f]">
                What should OpenAI build as their first AI device?
              </h2>
              <p>
                As a team of 3 product designers, our goal was to land on a clear vision
                within 7 weeks. ChatGPT sits as an app at the top of the stack—meaning
                OpenAI relies heavily on lower hardware and OS layers controlled by Apple
                and Google.
              </p>
              <CaseFigure caption="Problem: ChatGPT at the top of the tech stack">
                <img
                  src="/sites/rachelchen/projects/openai/1-problem.svg"
                  alt="Problem stack diagram"
                  className="w-full h-auto block"
                />
              </CaseFigure>
            </section>

            <section id={`rc-sec-openai-solution`} className="space-y-4">
              <p className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45">
                Solution
              </p>
              <h2 className="rc-serif text-[26px] leading-[1.2] text-[#32404f]">
                Introducing Tomo: the AI device that remembers so you don&apos;t have to...
              </h2>
              <p>
                A pin and pendant wearable serving as an ambient camera and microphone
                on-the-go, logging real-world events cleanly as <strong>Moments</strong> inside ChatGPT.
              </p>
              <CaseFigure caption="Tomo wearable pin & pendant">
                <img
                  src="/sites/rachelchen/projects/openai/2-tomo.png"
                  alt="Tomo wearable concept"
                  className="w-full h-auto block"
                />
              </CaseFigure>
            </section>

            <section id={`rc-sec-openai-core-flows`} className="space-y-4">
              <p className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45">
                Core Flows
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <CaseFigure caption="Smart prompts, in-the-moment">
                  <ControlledVideo src="/sites/rachelchen/projects/openai/cf-smart-prompt.mp4" />
                </CaseFigure>
                <CaseFigure caption="Chat with real-time context">
                  <ControlledVideo src="/sites/rachelchen/projects/openai/cf-chat-context.mp4" />
                </CaseFigure>
              </div>
              <CaseFigure caption="Onboarding to Tomo">
                <ControlledVideo src="/sites/rachelchen/projects/openai/onboarding.mp4" />
              </CaseFigure>
            </section>

            <section id={`rc-sec-openai-research`} className="space-y-4">
              <p className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45">
                Research
              </p>
              <h2 className="rc-serif text-[26px] leading-[1.2] text-[#32404f]">
                We researched the AI landscape and current devices on the market
              </h2>
              <CaseFigure caption="Consumer AI landscape synthesis">
                <img
                  src="/sites/rachelchen/projects/openai/4-ai-rabbit-hole.png"
                  alt="AI landscape research"
                  className="w-full h-auto block"
                />
              </CaseFigure>
            </section>

            <section id={`rc-sec-openai-form-factors`} className="space-y-4">
              <p className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45">
                Exploring Form Factors
              </p>
              <CaseFigure caption="Comparing productivity tools, home devices, and wearables">
                <img
                  src="/sites/rachelchen/projects/openai/5-form-factor.png"
                  alt="Form factors matrix"
                  className="w-full h-auto block"
                />
              </CaseFigure>
              <CaseFigure caption="Why Tomo?">
                <img
                  src="/sites/rachelchen/projects/openai/7-why-tomo.png"
                  alt="Why Tomo benefits"
                  className="w-full h-auto block"
                />
              </CaseFigure>
            </section>

            <section id={`rc-sec-openai-reflection`} className="space-y-4">
              <p className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45">
                Reflection
              </p>
              <h2 className="rc-serif text-[24px] leading-[1.2] text-[#32404f]">
                Memory becomes the bridge between hardware and models
              </h2>
              <CaseFigure caption="Systems thinking overview">
                <img
                  src="/sites/rachelchen/projects/openai/systems-thinking.svg"
                  alt="Systems thinking diagram"
                  className="w-full h-auto block"
                />
              </CaseFigure>
            </section>
          </>
        )}

        {slug === "notion" && (
          <>
            <div className="pt-4">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#32404f]/[0.04]">
                <video
                  src="/sites/rachelchen/projects/notion/notion.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>

              <h1 className="rc-serif text-[32px] xl:text-[36px] leading-[1.15] tracking-[-0.02em] text-[#32404f] mt-8">
                Setup experience for Notion&apos;s Custom Agents
              </h1>

              <div className="grid grid-cols-3 gap-6 mt-6 pt-5 border-t border-[#32404f]/10 text-[13.5px]">
                <div>
                  <p className="text-[#32404f]/45 mb-1">Collaborators</p>
                  <p className="text-[#32404f]">Shannon Rhee</p>
                </div>
                <div>
                  <p className="text-[#32404f]/45 mb-1">Timeline</p>
                  <p className="text-[#32404f]">June - August 2026</p>
                </div>
                <div>
                  <p className="text-[#32404f]/45 mb-1">Scope</p>
                  <p className="text-[#32404f]">Product Design</p>
                  <p className="text-[#32404f]">Product Engineering</p>
                </div>
              </div>
            </div>

            <section id={`rc-sec-notion-overview`} className="space-y-4">
              <p className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45">
                Overview
              </p>
              <h2 className="rc-serif text-[26px] leading-[1.2] text-[#32404f]">
                Notion&apos;s Custom Agents are powerful...
              </h2>
              <p>
                Custom agents let teams automate Q&amp;A, reporting, and triage—but
                translating open natural-language intent into deterministic configuration
                requires precise setup precision right inside the chat.
              </p>
              <div className="grid sm:grid-cols-3 gap-3">
                <CaseFigure caption="Answering questions" bg="gray">
                  <img
                    src="/sites/rachelchen/projects/notion/intro-1.gif"
                    alt="Answering questions"
                    className="w-full h-auto block"
                  />
                </CaseFigure>
                <CaseFigure caption="Triaging tasks" bg="gray">
                  <img
                    src="/sites/rachelchen/projects/notion/intro-2.gif"
                    alt="Triaging tasks"
                    className="w-full h-auto block"
                  />
                </CaseFigure>
                <CaseFigure caption="Automating reports" bg="gray">
                  <img
                    src="/sites/rachelchen/projects/notion/intro-3.gif"
                    alt="Automating reports"
                    className="w-full h-auto block"
                  />
                </CaseFigure>
              </div>
              <CaseFigure
                caption="Challenge: User prompt → agent config"
                bg="image"
                bgImage="/sites/rachelchen/projects/notion/frame-yellow.jpg"
              >
                <img
                  src="/sites/rachelchen/projects/notion/challenge.svg"
                  alt="Challenge diagram"
                  className="w-full h-auto block"
                />
              </CaseFigure>
            </section>

            <section id={`rc-sec-notion-capturing-inputs`} className="space-y-4">
              <p className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45">
                Capturing setup inputs
              </p>
              <h2 className="rc-serif text-[26px] leading-[1.2] text-[#32404f]">
                The setup experience was broken.
              </h2>
              <p>
                Adding integrations or specifying Slack channels forced users out of
                chat and into settings modals.
              </p>
              <div id={`rc-sec-notion-connections`} className="grid sm:grid-cols-2 gap-4">
                <CaseFigure caption="Problem: Connections required manual setup">
                  <ControlledVideo src="/sites/rachelchen/projects/notion/problem-connection.mp4" />
                </CaseFigure>
                <CaseFigure caption="Solution: Inline connection card" bg="blue">
                  <ControlledVideo src="/sites/rachelchen/projects/notion/solution-connection-card.mp4" />
                </CaseFigure>
              </div>
            </section>

            <section id={`rc-sec-notion-communicating-edits`} className="space-y-4">
              <p className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45">
                Communicating edits
              </p>
              <h2 className="rc-serif text-[26px] leading-[1.2] text-[#32404f]">
                Editing and saving agents was super confusing
              </h2>

              {/* Interactive 4-Step Problem Carousel */}
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2 text-[12.5px]">
                  {[
                    "01 / The experience left users asking...",
                    "02 / What has updated?",
                    "03 / Do I have to save my agent?",
                    "04 / What changes am I saving?",
                  ].map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setNotionSlide(idx)}
                      className={`px-3 py-1.5 rounded-[6px] transition-colors ${
                        notionSlide === idx
                          ? "bg-[#e65f2e] text-white font-medium"
                          : "bg-[#32404f]/[0.05] text-[#32404f]/65 hover:text-[#32404f]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <CaseFigure caption="Problem: Editing and saving clarity">
                  <img
                    src={`/sites/rachelchen/projects/notion/problem-carousel-${notionSlide + 1}.png`}
                    alt="Problem carousel frame"
                    className="w-full h-auto block"
                  />
                </CaseFigure>
              </div>
            </section>

            <section id={`rc-sec-notion-solution`} className="space-y-4">
              <p className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45">
                Solution &amp; Reflection
              </p>
              <CaseFigure
                caption="Inline Save Card Diff UI"
                bg="image"
                bgImage="/sites/rachelchen/projects/notion/frame-purple.jpg"
              >
                <img
                  src="/sites/rachelchen/projects/notion/exploration-save-card.svg"
                  alt="Save card exploration"
                  className="w-full h-auto block"
                />
              </CaseFigure>
              <div id={`rc-sec-notion-reflection`}>
                <p>
                  By grounding chat interactions in structured inline tools (connection
                  cards, entity surveys, and atomic save summaries), users gained full
                  confidence from first prompt to production agent.
                </p>
              </div>
            </section>
          </>
        )}

        {slug === "figma" && (
          <>
            <div className="pt-4">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#32404f]/[0.04]">
                <video
                  src="/sites/rachelchen/projects/figma/figma.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>

              <h1 className="rc-serif text-[32px] xl:text-[36px] leading-[1.15] tracking-[-0.02em] text-[#32404f] mt-8">
                Mobile-first for Figma
              </h1>

              <div className="grid grid-cols-3 gap-6 mt-6 pt-5 border-t border-[#32404f]/10 text-[13.5px]">
                <div>
                  <p className="text-[#32404f]/45 mb-1">Collaborators</p>
                  <p className="text-[#32404f]">Emmi Wu · Christina Raganit · Angelina Cao</p>
                </div>
                <div>
                  <p className="text-[#32404f]/45 mb-1">Timeline</p>
                  <p className="text-[#32404f]">October 2025</p>
                </div>
                <div>
                  <p className="text-[#32404f]/45 mb-1">Scope</p>
                  <p className="text-[#32404f]">Product Design · User Research</p>
                </div>
              </div>
            </div>

            <section id={`rc-sec-figma-overview`} className="space-y-4">
              <p className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45">
                Overview
              </p>
              <h2 className="rc-serif text-[26px] leading-[1.2] text-[#32404f]">
                How can Figma enable short bursts of creative work?
              </h2>
              <CaseFigure caption="Design sprint brief">
                <img
                  src="/sites/rachelchen/projects/figma/brief.png"
                  alt="Figma sprint brief"
                  className="w-full h-auto block"
                />
              </CaseFigure>
            </section>

            <section id={`rc-sec-figma-problem`} className="space-y-4">
              <p className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45">
                Problem
              </p>
              <h2 className="rc-serif text-[26px] leading-[1.2] text-[#32404f]">
                Today&apos;s design tools are not built for sparks of creativity
              </h2>
              <CaseFigure caption="Fragmented mobile capture vs desktop canvas">
                <img
                  src="/sites/rachelchen/projects/figma/problem.png"
                  alt="Problem synthesis"
                  className="w-full h-auto block"
                />
              </CaseFigure>
            </section>

            <section id={`rc-sec-figma-principles`} className="space-y-4">
              <p className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45">
                Principles around an &ldquo;idea&rdquo;
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  {
                    src: "/sites/rachelchen/projects/figma/context.png",
                    cap: "Anchored to context",
                  },
                  {
                    src: "/sites/rachelchen/projects/figma/richness.png",
                    cap: "Captured in full",
                  },
                  {
                    src: "/sites/rachelchen/projects/figma/buildable.png",
                    cap: "Built to build on",
                  },
                ].map((p) => (
                  <CaseFigure key={p.cap} caption={p.cap}>
                    <img src={p.src} alt={p.cap} className="w-full h-auto block" />
                  </CaseFigure>
                ))}
              </div>
            </section>

            <section id={`rc-sec-figma-solution`} className="space-y-4">
              <p className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45">
                Solution
              </p>
              <h2 className="rc-serif text-[26px] leading-[1.2] text-[#32404f]">
                Live Comments: Give rich feedback on-the-go.
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <CaseFigure caption="Creating Live Comments on mobile">
                  <ControlledVideo src="/sites/rachelchen/projects/figma/live-comments-phone.mp4" />
                </CaseFigure>
                <CaseFigure caption="Reviewing Live Comments on desktop">
                  <ControlledVideo src="/sites/rachelchen/projects/figma/desktop-final.mp4" />
                </CaseFigure>
              </div>
              <CaseFigure caption="Separating comment layer from design layer">
                <img
                  src="/sites/rachelchen/projects/figma/comment-design-layer.svg"
                  alt="Separate layers architecture"
                  className="w-full h-auto block"
                />
              </CaseFigure>
            </section>

            <section id={`rc-sec-figma-outcome`} className="space-y-4">
              <p className="rc-mono text-[11px] uppercase tracking-[0.06em] text-[#32404f]/45">
                Outcome
              </p>
              <CaseFigure caption="Design sprint critique & key takeaways">
                <img
                  src="/sites/rachelchen/projects/figma/outcome-1.png"
                  alt="Outcome metrics"
                  className="w-full h-auto block"
                />
              </CaseFigure>
            </section>
          </>
        )}
      </article>
    </div>
  );
}
