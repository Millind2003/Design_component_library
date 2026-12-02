"use client";

import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { NoonSignup } from "./types";
import { noonAssets } from "./primitives";

const SEEN_KEY = "noon:signup-seen";
const SUBSCRIBED_KEY = "noon:signup-subscribed";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const store = {
  get(k: string) {
    try {
      return !!localStorage.getItem(k);
    } catch {
      return false;
    }
  },
  set(k: string) {
    try {
      localStorage.setItem(k, "1");
    } catch {
      /* private mode */
    }
  },
};

type Step = "interests" | "contact" | "success";

/**
 * The newsletter modal (`.signup--right.signup--size-l`): opens 2s after the
 * first visit, remembers dismissal in localStorage, and after that lives as the
 * "Join the NOON CLUB" pill in the bottom-right. Three steps: pick an
 * interest → email → success. The image half sits right of the copy from 768px.
 */
export function SignupPopup({ data, delay = 2000 }: { data: NoonSignup; delay?: number }) {
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState(false);
  const [step, setStep] = useState<Step>("interests");
  const [interest, setInterest] = useState("");
  const [email, setEmail] = useState("");
  const [invalid, setInvalid] = useState(false);

  const updatePill = useCallback((isOpen: boolean) => {
    setPill(store.get(SEEN_KEY) && !store.get(SUBSCRIBED_KEY) && !isOpen);
  }, []);

  const show = useCallback(
    (s: Step) => {
      setStep(s);
      setOpen(true);
      document.documentElement.classList.add("overflow-hidden");
      updatePill(true);
    },
    [updatePill],
  );

  const close = useCallback(() => {
    setOpen(false);
    document.documentElement.classList.remove("overflow-hidden");
    store.set(SEEN_KEY);
    updatePill(false);
  }, [updatePill]);

  useEffect(() => {
    // localStorage is only readable on the client, so the pill/modal state is
    // resolved after mount (deferred a tick to keep hydration stable).
    const seen = store.get(SEEN_KEY);
    const t = setTimeout(() => (seen ? updatePill(false) : show("interests")), seen ? 0 : delay);
    return () => clearTimeout(t);
  }, [delay, show, updatePill]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <div
      style={
        {
          "--nw-signup-radius": "20px",
          "--nw-signup-logo-w": "100px",
          "--nw-signup-btn-w": "260px",
        } as React.CSSProperties
      }
    >
      {/* .signup__pill */}
      <button
        type="button"
        hidden={!pill}
        onClick={() => show(store.get(SUBSCRIBED_KEY) ? "success" : "interests")}
        className="nw-mono fixed bottom-4 left-1/2 z-[110] flex min-w-[260px] -translate-x-1/2 items-center justify-center gap-2 rounded-[16px] border-0 bg-[var(--nw-clay)] px-5 py-4 text-[12px] leading-3 tracking-[0.03em] whitespace-nowrap text-white uppercase shadow-[0_4px_6px_-1px_#00000026] md:right-[30px] md:bottom-7 md:left-auto md:translate-x-0"
      >
        <span>{data.pill}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={noonAssets.snowflake} alt="" width={12} height={12} className="flex-shrink-0 brightness-0 invert" />
      </button>

      {/* .signup__overlay */}
      {open && (
        <div className="nw-signup-fade fixed inset-0 z-[120] flex items-center justify-center p-2 md:p-10">
          <div
            className="fixed inset-0 h-[100lvh] bg-[#e1dfd74d] backdrop-blur-[12px]"
            onClick={close}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Join the NOON CLUB"
            className="relative flex h-[784px] max-h-full w-full max-w-[1400px] flex-col overflow-hidden rounded-[20px] bg-[#f8f8f5] md:h-full md:max-h-[880px] md:flex-row"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="absolute top-6 right-6 z-[2] md:top-[38px] md:right-[41px] md:invert"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={noonAssets.close} alt="" width={16} height={16} />
            </button>

            {/* .signup__content */}
            <div className="flex flex-shrink-0 flex-col items-center px-[38px] pt-[clamp(24px,calc((100dvh-600px)/3),64px)] pb-5 text-center md:w-[49%] md:flex-none md:px-12 md:pt-[clamp(40px,18vh,190px)] md:pb-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={data.logo.src}
                alt={data.logo.alt}
                width={data.logo.width}
                height={data.logo.height}
                className="h-auto w-[100px]"
              />

              {step === "interests" && (
                <div className="flex w-full flex-col items-center">
                  <h2 className="mt-[clamp(20px,calc((100dvh-600px)/6),32px)] max-w-[300px] text-[30px] leading-[1.1] font-normal tracking-[-0.02em] text-balance text-[var(--nw-ink)] md:mt-14 md:max-w-[560px] md:text-[clamp(26px,3.3vw,46px)]">
                    {data.interests.title}
                  </h2>
                  <div className="mt-[26px] grid w-full max-w-[260px] gap-2 md:mt-[30px]">
                    {data.interests.choices.map((c) => (
                      <button
                        key={c}
                        type="button"
                        className="nw-ui flex h-[50px] w-full items-center justify-center rounded-[16px] border-0 bg-[var(--nw-ink)] px-4 text-[13px] leading-[18px] font-medium tracking-[-0.02em] text-white transition-opacity hover:opacity-70"
                        onClick={() => {
                          setInterest(c);
                          setStep("contact");
                        }}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="mt-[17px] text-[13px] leading-[18px] text-[var(--nw-ink)] underline"
                    onClick={close}
                  >
                    {data.interests.skip}
                  </button>
                </div>
              )}

              {step === "contact" && (
                <div className="flex w-full flex-col items-center">
                  <h2 className="mt-[clamp(20px,calc((100dvh-600px)/6),32px)] max-w-[300px] text-[30px] leading-[1.1] font-normal tracking-[-0.02em] text-balance text-[var(--nw-ink)] md:mt-14 md:max-w-[560px] md:text-[clamp(26px,3.3vw,46px)]">
                    {data.contact.title.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </h2>
                  <form
                    className="mt-[clamp(24px,calc((100dvh-600px)/5),40px)] mb-12 flex w-full max-w-[360px] flex-col gap-4 md:mt-[33px] md:mb-0"
                    noValidate
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!EMAIL_RE.test(email.trim())) {
                        setInvalid(true);
                        return;
                      }
                      store.set(SUBSCRIBED_KEY);
                      store.set(SEEN_KEY);
                      setStep("success");
                    }}
                  >
                    <label className="sr-only" htmlFor="nw-signup-email">
                      Email
                    </label>
                    <input
                      id="nw-signup-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setInvalid(false);
                      }}
                      placeholder={data.contact.placeholder}
                      autoComplete="email"
                      data-interest={interest}
                      className={cn(
                        "h-[50px] w-full rounded-[16px] border bg-white px-6 text-[16px] text-[var(--nw-ink)] outline-none focus:border-[var(--nw-ink)]",
                        invalid ? "border-[#b42318]" : "border-[var(--nw-silver)]",
                      )}
                    />
                    <button
                      type="submit"
                      className="nw-ui flex h-[50px] w-full items-center justify-center rounded-[16px] border-0 bg-[var(--nw-ink)] px-4 text-[13px] leading-[18px] font-medium tracking-[-0.02em] text-white transition-opacity hover:opacity-70"
                    >
                      {data.contact.submit}
                    </button>
                  </form>
                </div>
              )}

              {step === "success" && (
                <div className="flex w-full flex-col items-center">
                  <h2 className="mt-[clamp(20px,calc((100dvh-600px)/6),32px)] max-w-[300px] text-[30px] leading-[1.1] font-normal tracking-[-0.02em] text-balance text-[var(--nw-ink)] md:mt-14 md:max-w-[560px] md:text-[clamp(26px,3.3vw,46px)]">
                    {data.success.title}
                  </h2>
                  <p className="my-9 mb-[55px] max-w-[200px] text-[18px] leading-[1.3] tracking-[-0.01em] text-[var(--nw-ink)] md:mt-10 md:mb-[43px] md:max-w-[440px] md:text-[clamp(17px,1.7vw,24px)]">
                    {data.success.message}
                  </p>
                  <button
                    type="button"
                    onClick={close}
                    className="nw-ui mb-12 flex h-[50px] w-full max-w-[360px] items-center justify-center rounded-[16px] border-0 bg-[var(--nw-ink)] px-4 text-[13px] leading-[18px] font-medium tracking-[-0.02em] text-white transition-opacity hover:opacity-70 md:mb-0"
                  >
                    {data.success.button}
                  </button>
                </div>
              )}
            </div>

            {/* .signup__image */}
            <div
              className="relative min-h-0 flex-1 bg-[var(--nw-gray-warm)] bg-cover bg-[center_13%] bg-no-repeat md:bg-center"
              style={{ backgroundImage: `url(${data.image})` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
