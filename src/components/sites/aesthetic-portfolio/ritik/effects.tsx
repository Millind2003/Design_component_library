"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BulbIcon,
  CloseIcon,
  EyeIcon,
  LongArrowRightIcon,
  ReplayIcon,
} from "./icons";
import type { RitikPageId, ScreenItem, StripTile, TextRun } from "./types";

/* --------------------------------------------------------------------------
 * Ordered Bayer 4x4 matrix + batch alpha drawer (1:1 with ritikgoyal.in)
 * ------------------------------------------------------------------------ */
export const BAYER: number[][] = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
].map((row) => row.map((v) => (v + 0.5) / 16));

export class DitherBatch {
  private cells: number[][];
  private used: number[];
  private palette: string[] = [];
  private key = -1;

  constructor() {
    this.cells = Array.from({ length: 256 }, () => []);
    this.used = [];
  }

  setColor(r: number, g: number, b: number) {
    const k = (r << 16) | (g << 8) | b;
    if (k === this.key && this.palette.length) return;
    this.key = k;
    const p: string[] = Array(256);
    for (let i = 0; i < 256; i++) {
      p[i] = `rgba(${r},${g},${b},${i / 255})`;
    }
    this.palette = p;
  }

  reset() {
    for (let i = 0; i < this.used.length; i++) {
      this.cells[this.used[i]].length = 0;
    }
    this.used.length = 0;
  }

  add(x: number, y: number, size: number, alpha: number) {
    let bucket = (255 * alpha + 0.5) | 0;
    if (bucket < 0) bucket = 0;
    else if (bucket > 255) bucket = 255;
    const arr = this.cells[bucket];
    if (arr.length === 0) this.used.push(bucket);
    arr.push(x, y, size);
  }

  flush(ctx: CanvasRenderingContext2D) {
    for (let i = 0; i < this.used.length; i++) {
      const b = this.used[i];
      const arr = this.cells[b];
      ctx.fillStyle = this.palette[b];
      for (let j = 0; j < arr.length; j += 3) {
        ctx.fillRect(arr[j], arr[j + 1], arr[j + 2], arr[j + 2]);
      }
    }
  }
}

interface DitherParams {
  cellSize: number;
  contrast: number;
  brightness: number;
  floor: number;
  edge: number;
  dotMin: number;
  invert: boolean;
  color: string;
  focusXPct: number;
  focusYPct: number;
  fps: number;
  flicker: number;
  shimmer: number;
}

function parseHexColor(hex: string): [number, number, number] {
  let clean = hex.replace("#", "");
  if (clean.length === 3) {
    clean = clean
      .split("")
      .map((c) => c + c)
      .join("");
  }
  const num = parseInt(clean || "0a3bae", 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function DitherPortraitCanvas({
  params,
  activeQuery,
  intro = true,
}: {
  params: DitherParams;
  activeQuery: string;
  intro?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const paramsRef = useRef(params);

  useEffect(() => {
    paramsRef.current = params;
  }, [params]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mq = window.matchMedia(activeQuery);

    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let bakedCell = 0;
    let bakedWidth = 0;
    let lum = new Float32Array(0);
    let edge = new Float32Array(0);
    let ready = false;
    let running = false;
    let rafId = 0;
    let lastDraw = 0;
    let srcLoaded = false;
    let introStart: number | null = null;
    const img = new Image();
    const batch = new DitherBatch();
    let decoded = false;
    let visible = false;

    const sizeCanvas = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return false;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return true;
    };

    const bake = (cell: number) => {
      if (!img.naturalWidth || !w || !h) return;
      cols = Math.max(1, Math.ceil(w / cell));
      rows = Math.max(1, Math.ceil(h / cell));
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      const imgAsp = img.width / img.height;
      const canAsp = cols / rows;
      const fx = paramsRef.current.focusXPct / 100;
      const fy = paramsRef.current.focusYPct / 100;
      let sw = img.width;
      let sh = img.height;
      let sx = 0;
      let sy = 0;
      if (imgAsp > canAsp) {
        sw = img.height * canAsp;
        sx = (img.width - sw) * fx;
      } else {
        sh = img.width / canAsp;
        sy = (img.height - sh) * fy;
      }
      octx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const data = octx.getImageData(0, 0, cols, rows).data;
      const total = cols * rows;
      let alphaSum = 0;
      for (let i = 3; i < data.length; i += 4) alphaSum += data[i];
      if (alphaSum === 0) {
        ready = false;
        return;
      }
      lum = new Float32Array(total);
      for (let i = 0; i < total; i++) {
        lum[i] = data[4 * i] / 255;
      }
      edge = new Float32Array(total);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const idx = y * cols + x;
          const right = x < cols - 1 ? lum[idx + 1] : lum[idx];
          const down = y < rows - 1 ? lum[idx + cols] : lum[idx];
          edge[idx] = Math.min(
            1,
            (Math.abs(lum[idx] - right) + Math.abs(lum[idx] - down)) * 2.2
          );
        }
      }
      bakedCell = cell;
      bakedWidth = canvas.width;
      ready = true;
    };

    const draw = (now: number) => {
      const p = paramsRef.current;
      if (!img.naturalWidth || !w) return;
      if (p.cellSize !== bakedCell || canvas.width !== bakedWidth) {
        bake(p.cellSize);
      }
      if (!ready) return;

      let cell = p.cellSize;
      if (introStart !== null) {
        const t = Math.min(1, (now - introStart) / 2000);
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        cell = 100 + (p.cellSize - 100) * ease;
        if (t >= 1) introStart = null;
      }
      if (cell < p.cellSize) cell = p.cellSize;

      const [r, g, b] = parseHexColor(p.color);
      const sec = now / 1000;
      ctx.clearRect(0, 0, w, h);
      batch.setColor(r, g, b);
      batch.reset();

      const flick = reducedMotion
        ? 1
        : 1 - p.flicker * (0.5 + 0.5 * Math.sin(13 * sec) * Math.sin(7.3 * sec));
      const drawCols = Math.max(1, Math.ceil(w / cell));
      const drawRows = Math.max(1, Math.ceil(h / cell));
      const scale = cell / bakedCell;

      for (let gy = 0; gy < drawRows; gy++) {
        const y0 = Math.min(rows - 1, Math.floor(gy * scale));
        const y1 = Math.min(rows, Math.max(y0 + 1, Math.floor((gy + 1) * scale)));
        for (let gx = 0; gx < drawCols; gx++) {
          const x0 = Math.min(cols - 1, Math.floor(gx * scale));
          const x1 = Math.min(cols, Math.max(x0 + 1, Math.floor((gx + 1) * scale)));
          let lSum = 0;
          let eSum = 0;
          let count = 0;
          for (let yy = y0; yy < y1; yy++) {
            const base = yy * cols;
            for (let xx = x0; xx < x1; xx++) {
              lSum += lum[base + xx];
              eSum += edge[base + xx];
              count++;
            }
          }
          const avg = lSum / count;
          if (avg < p.floor) continue;
          let tone = p.invert ? 1 - avg : avg;
          tone = (tone - 0.5) * p.contrast + 0.5 + p.brightness + (eSum / count) * p.edge;
          const shimmerOffset = reducedMotion
            ? 0
            : Math.sin(3 * sec + (0.7 * gx + 1.3 * gy)) * p.shimmer;
          const diff = tone * flick - (BAYER[gy & 3][gx & 3] + shimmerOffset);
          if (diff <= 0) continue;
          const dotSize = cell * Math.min(1, p.dotMin + 1.7 * diff);
          const inset = (cell - dotSize) / 2;
          batch.add(gx * cell + inset, gy * cell + inset, dotSize, Math.min(1, 0.55 + diff));
        }
      }
      batch.flush(ctx);
    };

    const tick = (now: number) => {
      if (!running) return;
      const p = paramsRef.current;
      if (now - lastDraw >= 1000 / Math.max(1, p.fps)) {
        lastDraw = now;
        draw(now);
        if (introStart === null && p.flicker <= 0 && p.shimmer <= 0) {
          running = false;
          return;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reducedMotion || !ready) return;
      running = true;
      rafId = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    const init = () => {
      if (!sizeCanvas()) return;
      introStart = !intro || reducedMotion ? null : performance.now();
      draw(performance.now());
      if (!reducedMotion) start();
    };

    const loadImg = () => {
      if (!srcLoaded && mq.matches) {
        srcLoaded = true;
        img.src = "/sites/ritik/images/hero-portrait.jpg";
      }
    };

    img.onload = () => {
      if (decoded) {
        init();
        return;
      }
      const done = () => {
        decoded = true;
        init();
      };
      if (typeof img.decode === "function") img.decode().then(done, done);
      else done();
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          visible = e.isIntersecting;
          if (visible) start();
          else stop();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      if (!srcLoaded || !img.naturalWidth) return;
      if (sizeCanvas()) {
        draw(performance.now());
        if (!reducedMotion) start();
      }
    });
    ro.observe(canvas);

    const onVis = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };
    document.addEventListener("visibilitychange", onVis);
    mq.addEventListener("change", loadImg);
    loadImg();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      mq.removeEventListener("change", loadImg);
    };
  }, [activeQuery, intro]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Portrait of Ritik Goyal, rendered as a dithered halftone"
      className="h-full w-full"
    />
  );
}

const DESKTOP_PORTRAIT_PARAMS: DitherParams = {
  cellSize: 4,
  contrast: 2.05,
  brightness: 0.07,
  floor: 0,
  edge: 0.41,
  dotMin: 0.75,
  invert: true,
  color: "#0a3bae",
  focusXPct: 50,
  focusYPct: 50,
  fps: 25,
  flicker: 0.16,
  shimmer: 0.085,
};

const MOBILE_PORTRAIT_PARAMS: DitherParams = {
  ...DESKTOP_PORTRAIT_PARAMS,
  cellSize: 3,
  focusYPct: 32,
  fps: 20,
};

const MOBILE_PORTRAIT_MASK =
  "linear-gradient(to bottom, #000 50%, rgba(0,0,0,0.72) 72%, rgba(0,0,0,0.34) 88%, transparent 100%)";

export function HeroPortraitStage() {
  const desktopRef = useRef<HTMLDivElement | null>(null);
  const [topPx, setTopPx] = useState<number | null>(null);

  useEffect(() => {
    const el = desktopRef.current;
    if (!el) return;
    const heading = document.querySelector("[data-rg-hero-heading]");
    const parent = el.offsetParent as HTMLElement | null;
    if (!heading || !parent) return;

    const measure = () => {
      setTopPx(
        heading.getBoundingClientRect().top - parent.getBoundingClientRect().top
      );
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(parent);
    for (const child of Array.from(parent.children)) ro.observe(child);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const desktopStyle: React.CSSProperties = {
    left: "100%",
    top: topPx === null ? "calc(50% - 182px)" : `${topPx}px`,
    bottom: 0,
    width: "320px",
    transform: "translateX(-50%)",
    opacity: 1,
    WebkitMaskImage:
      "radial-gradient(120% 120% at 56% 60%, #000 100%, transparent 100%)",
    maskImage:
      "radial-gradient(120% 120% at 56% 60%, #000 100%, transparent 100%)",
  };

  return (
    <>
      <div
        className="-mx-5 mb-7 aspect-[32/27] select-none sm:-mx-8 lg:hidden"
        style={{ maskImage: MOBILE_PORTRAIT_MASK, WebkitMaskImage: MOBILE_PORTRAIT_MASK }}
      >
        <DitherPortraitCanvas
          params={MOBILE_PORTRAIT_PARAMS}
          activeQuery="(max-width: 1023px)"
        />
      </div>
      <div
        ref={desktopRef}
        style={desktopStyle}
        className="pointer-events-none absolute hidden select-none lg:block"
      >
        <DitherPortraitCanvas
          params={DESKTOP_PORTRAIT_PARAMS}
          activeQuery="(min-width: 1024px)"
        />
      </div>
    </>
  );
}

/* --------------------------------------------------------------------------
 * How I Work Dithered Night Desk Stage (Desktop sticky + Mobile collapse)
 * ------------------------------------------------------------------------ */
const HIW_SCENE_SRC = "/sites/ritik/images/how-i-work-scene.jpg";
const HIW_ASPECT = 335 / 637;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function HowIWorkStage() {
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const sticky = stickyRef.current;
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!sticky || !box || !canvas) return;
    const section = sticky.parentElement;
    if (!section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const [r, g, b] = parseHexColor("#0a3bae");
    const batch = new DitherBatch();
    batch.setColor(r, g, b);

    let cw = 0;
    let ch = 0;
    let cols = 0;
    let rows = 0;
    let lum = new Float32Array(0);
    let edge = new Float32Array(0);
    let ready = false;
    let running = false;
    let inView = false;
    let rafId = 0;
    let lastDraw = 0;
    const img = new Image();
    const off = document.createElement("canvas");
    const octx = off.getContext("2d", { willReadFrequently: true });
    let hasPixels = false;

    const bake = () => {
      if (!img.naturalWidth || !cw || !ch || !octx) return;
      cols = Math.max(1, Math.ceil(cw / 3));
      rows = Math.max(1, Math.ceil(ch / 3));
      off.width = cols;
      off.height = rows;
      const imgAsp = img.width / img.height;
      const canAsp = cols / rows;
      let sw = img.width;
      let sh = img.height;
      let sx = 0;
      let sy = 0;
      if (imgAsp > canAsp) {
        sw = img.height * canAsp;
        sx = (img.width - sw) * 0.5;
      } else {
        sh = img.width / canAsp;
        sy = (img.height - sh) * 0.5;
      }
      octx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const data = octx.getImageData(0, 0, cols, rows).data;
      const total = cols * rows;
      if (!hasPixels) {
        let sum = 0;
        for (let i = 3; i < data.length; i += 4) sum += data[i];
        if (sum === 0) {
          ready = false;
          return;
        }
        hasPixels = true;
      }
      if (lum.length < total) {
        lum = new Float32Array(total);
        edge = new Float32Array(total);
      }
      for (let i = 0; i < total; i++) {
        lum[i] =
          (0.299 * data[4 * i] +
            0.587 * data[4 * i + 1] +
            0.114 * data[4 * i + 2]) /
          255;
      }
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const idx = y * cols + x;
          const right = x < cols - 1 ? lum[idx + 1] : lum[idx];
          const down = y < rows - 1 ? lum[idx + cols] : lum[idx];
          edge[idx] = Math.min(
            1,
            (Math.abs(lum[idx] - right) + Math.abs(lum[idx] - down)) * 2.2
          );
        }
      }
      ready = true;
    };

    const draw = (now: number) => {
      if (!ready) return;
      const sec = now / 1000;
      ctx.clearRect(0, 0, cw, ch);
      const flick = reducedMotion
        ? 1
        : 1 - 0.18 * (0.5 + 0.5 * Math.sin(13 * sec) * Math.sin(7.3 * sec));
      batch.reset();
      for (let y = 0; y < rows; y++) {
        const base = y * cols;
        const bRow = BAYER[y & 3];
        for (let x = 0; x < cols; x++) {
          const l = lum[base + x];
          if (l < 0) continue;
          let tone = 1 - l;
          tone = (tone - 0.5) * 2 + 0.5 + 0.07 + 0.41 * edge[base + x];
          const diff = tone * flick - bRow[x & 3];
          if (diff <= 0) continue;
          const dotSize = 3 * Math.min(1, 0.75 + 1.7 * diff);
          const inset = (3 - dotSize) / 2;
          batch.add(3 * x + inset, 3 * y + inset, dotSize, Math.min(1, 0.55 + diff));
        }
      }
      batch.flush(ctx);
    };

    const tick = (now: number) => {
      if (!running) return;
      if (now - lastDraw >= 33.333) {
        lastDraw = now;
        draw(now);
      }
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reducedMotion || !ready) return;
      running = true;
      rafId = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    let winW = 0;
    let winH = 0;
    let padBottom = 0;
    const contentEl = section.querySelector<HTMLElement>("[data-rg-hiw-content]");
    const headingEl = section.querySelector<HTMLElement>("[data-rg-hiw-heading]");
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    let prevW = 0;
    let prevH = 0;
    let contentVisible: boolean | null = null;

    const measureWin = () => {
      winW = window.innerWidth;
      winH = window.innerHeight;
      padBottom =
        (contentEl && parseFloat(getComputedStyle(contentEl).paddingBottom)) || 0;
    };

    const updateLayout = () => {
      if (!mqDesktop.matches) {
        if (contentEl && contentVisible !== null) {
          contentEl.style.opacity = "";
          contentEl.style.visibility = "";
          contentEl.style.transform = "";
          contentEl.style.transition = "";
          contentVisible = null;
        }
        if (headingEl) delete headingEl.dataset.overImage;
        return;
      }

      const secRect = section.getBoundingClientRect();
      const headRect = headingEl ? headingEl.getBoundingClientRect() : null;
      const boxRect = headingEl ? box.getBoundingClientRect() : null;
      const p = Math.min(1, Math.max(0, -secRect.top / (2.5 * winH)));
      const e = easeInOutCubic(p);

      const colLeft = Math.max((winW - 1152) / 2, 0) + 32 + 208 + 56;
      const targetW = Math.max(220, Math.min(0.72 * HIW_ASPECT * winH, colLeft - 48));
      const boxW = winW + (targetW - winW) * e;
      const boxH = winH + (targetW / HIW_ASPECT - winH) * e;
      const floorBottom = Math.min(padBottom, winH - secRect.bottom + padBottom);
      const bottomPx = Math.max(0, floorBottom);

      box.style.left = "0px";
      box.style.bottom = `${bottomPx}px`;
      box.style.width = `${boxW}px`;
      box.style.height = `${boxH}px`;

      if (headingEl && headRect && boxRect) {
        const overlaps =
          headRect.left < boxRect.right &&
          headRect.right > boxRect.left &&
          headRect.top < boxRect.bottom &&
          headRect.bottom > boxRect.top;
        if (overlaps) headingEl.dataset.overImage = "true";
        else delete headingEl.dataset.overImage;
      }

      if (contentEl) {
        const offset = secRect.top + 2.5 * winH;
        contentEl.style.transform = offset > 0 ? `translateY(${-offset}px)` : "";
        const nextVis = contentVisible ? p >= 0.75 : p >= 0.8;
        if (nextVis !== contentVisible) {
          if (contentVisible === null) {
            contentEl.style.transition = "none";
          } else {
            contentEl.style.transition = nextVis
              ? "opacity 500ms ease"
              : "opacity 250ms ease, visibility 0s linear 250ms";
          }
          contentEl.style.opacity = nextVis ? "1" : "0";
          contentEl.style.visibility = nextVis ? "visible" : "hidden";
          contentVisible = nextVis;
        }
      }

      const quantW = Math.max(6, 6 * Math.round(boxW / 6));
      const quantH = Math.max(6, 6 * Math.round(boxH / 6));
      if (quantW !== prevW || quantH !== prevH) {
        prevW = quantW;
        prevH = quantH;
        cw = quantW;
        ch = quantH;
        canvas.width = Math.round(quantW * dpr);
        canvas.height = Math.round(quantH * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (img.naturalWidth) {
          bake();
          draw(performance.now());
        }
      }
    };

    let scrollScheduled = false;
    const onScroll = () => {
      if (scrollScheduled) return;
      scrollScheduled = true;
      requestAnimationFrame(() => {
        scrollScheduled = false;
        updateLayout();
      });
    };

    const onResize = () => {
      measureWin();
      updateLayout();
    };

    measureWin();
    updateLayout();

    let decoded = false;
    img.onload = () => {
      const done = () => {
        decoded = true;
        bake();
        draw(performance.now());
        if (inView) start();
      };
      if (decoded) done();
      else if (typeof img.decode === "function") img.decode().then(done, done);
      else done();
    };
    img.src = HIW_SCENE_SRC;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          inView = e.isIntersecting;
          if (inView) start();
          else stop();
        }
      },
      { threshold: 0 }
    );
    io.observe(sticky);

    const onVis = () => {
      if (document.hidden) stop();
      else if (inView) start();
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    mqDesktop.addEventListener("change", onResize);

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      mqDesktop.removeEventListener("change", onResize);
      if (contentEl) {
        contentEl.style.opacity = "";
        contentEl.style.visibility = "";
        contentEl.style.transform = "";
        contentEl.style.transition = "";
      }
      if (headingEl) delete headingEl.dataset.overImage;
    };
  }, []);

  return (
    <div
      ref={stickyRef}
      className="pointer-events-none sticky top-0 z-10 hidden h-screen lg:block"
    >
      <div ref={boxRef} className="absolute">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="A dithered illustration of a designer working at a desk at night, seen from above"
          className="h-full w-full"
        />
      </div>
    </div>
  );
}

export function HowIWorkStageMobile() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const sticky = stickyRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !sticky || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mqMobile = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const [r, g, b] = parseHexColor("#0a3bae");
    const batch = new DitherBatch();
    batch.setColor(r, g, b);

    const contentEl = wrap.parentElement?.querySelector<HTMLElement>(
      "[data-rg-hiw-content]"
    );

    let cw = 0;
    let ch = 0;
    let cols = 0;
    let rows = 0;
    let lum = new Float32Array(0);
    let edge = new Float32Array(0);
    let ready = false;
    let running = false;
    let inView = false;
    let rafId = 0;
    let lastDraw = 0;
    const img = new Image();

    const setup = () => {
      if (!mqMobile.matches) return;
      cw = document.documentElement.clientWidth;
      ch = Math.round(cw * 1.15);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvas.style.width = "100%";
      canvas.style.height = `${ch}px`;
      wrap.style.height = `${Math.round(ch * 1.1)}px`;
      sticky.style.height = `${Math.round(ch * 0.72)}px`;
      if (contentEl) contentEl.style.transform = "";

      if (!img.naturalWidth) return;
      cols = Math.max(1, Math.ceil(cw / 3));
      rows = Math.max(1, Math.ceil(ch / 3));
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;
      const imgAsp = img.width / img.height;
      const canAsp = cols / rows;
      let sw = img.width;
      let sh = img.height;
      let sx = 0;
      let sy = 0;
      if (imgAsp > canAsp) {
        sw = img.height * canAsp;
        sx = (img.width - sw) * 0.5;
      } else {
        sh = img.width / canAsp;
        sy = (img.height - sh) * 0.5;
      }
      octx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const data = octx.getImageData(0, 0, cols, rows).data;
      const total = cols * rows;
      lum = new Float32Array(total);
      edge = new Float32Array(total);
      for (let i = 0; i < total; i++) {
        lum[i] =
          (0.299 * data[4 * i] +
            0.587 * data[4 * i + 1] +
            0.114 * data[4 * i + 2]) /
          255;
      }
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const idx = y * cols + x;
          const right = x < cols - 1 ? lum[idx + 1] : lum[idx];
          const down = y < rows - 1 ? lum[idx + cols] : lum[idx];
          edge[idx] = Math.min(
            1,
            (Math.abs(lum[idx] - right) + Math.abs(lum[idx] - down)) * 2.2
          );
        }
      }
      ready = true;
    };

    const draw = (now: number) => {
      if (!ready) return;
      const sec = now / 1000;
      ctx.clearRect(0, 0, cw, ch);
      const flick = reducedMotion
        ? 1
        : 1 - 0.18 * (0.5 + 0.5 * Math.sin(13 * sec) * Math.sin(7.3 * sec));
      batch.reset();
      for (let y = 0; y < rows; y++) {
        const base = y * cols;
        const bRow = BAYER[y & 3];
        for (let x = 0; x < cols; x++) {
          const l = lum[base + x];
          let tone = 1 - l;
          tone = (tone - 0.5) * 2 + 0.5 + 0.07 + 0.41 * edge[base + x];
          const diff = tone * flick - bRow[x & 3];
          if (diff <= 0) continue;
          const dotSize = 3 * Math.min(1, 0.75 + 1.7 * diff);
          const inset = (3 - dotSize) / 2;
          batch.add(3 * x + inset, 3 * y + inset, dotSize, Math.min(1, 0.55 + diff));
        }
      }
      batch.flush(ctx);
    };

    const tick = (now: number) => {
      if (!running) return;
      if (now - lastDraw >= 33.333) {
        lastDraw = now;
        draw(now);
      }
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reducedMotion || !ready) return;
      running = true;
      rafId = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    img.onload = () => {
      setup();
      draw(performance.now());
      if (inView) start();
    };
    img.src = HIW_SCENE_SRC;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          inView = e.isIntersecting;
          if (inView && mqMobile.matches) start();
          else stop();
        }
      },
      { threshold: 0 }
    );
    io.observe(wrap);

    const onResize = () => {
      if (mqMobile.matches) {
        setup();
        draw(performance.now());
      } else {
        wrap.style.height = "";
        sticky.style.height = "";
      }
    };
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={wrapRef} className="md:hidden">
      <div ref={stickyRef} className="sticky top-0 w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="A dithered illustration of a designer working at a desk at night, seen from above"
          className="block w-full"
        />
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * Typewriter Words ("fast" / "right" with blinking underscore caret)
 * ------------------------------------------------------------------------ */
export function TypewriterWords({ words }: { words: string[] }) {
  const [display, setDisplay] = useState(words[0] ?? "fast");
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (
      !words.length ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    let wordIdx = 0;
    let charIdx = words[0].length;
    let phase: "typing" | "hold" | "deleting" = "hold";
    let active = true;

    const schedule = (ms: number) => {
      if (active) timer = setTimeout(step, ms);
    };

    function step() {
      const target = words[wordIdx];
      if (phase === "typing") {
        charIdx += 1;
        setDisplay(target.slice(0, charIdx));
        if (charIdx >= target.length) {
          phase = "hold";
          schedule(1600);
        } else {
          schedule(85);
        }
      } else if (phase === "hold") {
        phase = "deleting";
        schedule(45);
      } else {
        charIdx -= 1;
        setDisplay(target.slice(0, charIdx));
        if (charIdx <= 0) {
          wordIdx = (wordIdx + 1) % words.length;
          phase = "typing";
          schedule(380);
        } else {
          schedule(45);
        }
      }
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting !== active) {
          active = entry.isIntersecting;
          if (active) schedule(380);
          else if (timer) {
            clearTimeout(timer);
            timer = undefined;
          }
        }
      },
      { threshold: 0 }
    );
    if (spanRef.current) io.observe(spanRef.current);
    schedule(1600);

    return () => {
      if (timer) clearTimeout(timer);
      io.disconnect();
    };
  }, [words]);

  return (
    <span ref={spanRef} className="whitespace-nowrap">
      <span aria-hidden="true" className="text-[var(--rg-accent)]">
        {display}
      </span>
      <span
        aria-hidden="true"
        className="rg-tw-caret ml-0.5 text-[var(--rg-accent)]"
      >
        _
      </span>
      <span className="sr-only">{words[0]}</span>
    </span>
  );
}

/* --------------------------------------------------------------------------
 * Nav Scramble Hover Text
 * ------------------------------------------------------------------------ */
const SCRAMBLE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-_";

export function ScrambleText({ label }: { label: string }) {
  const [rendered, setRendered] = useState(label);
  const rafRef = useRef<number>(0);

  const runScramble = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    cancelAnimationFrame(rafRef.current);
    const start = performance.now();
    const duration = 260;

    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const locked = Math.floor(t * label.length);
      let next = "";
      for (let i = 0; i < label.length; i++) {
        if (label[i] === " " || i < locked) next += label[i];
        else next += SCRAMBLE_GLYPHS[(Math.random() * SCRAMBLE_GLYPHS.length) | 0];
      }
      setRendered(next);
      if (t < 1) rafRef.current = requestAnimationFrame(frame);
      else setRendered(label);
    };

    rafRef.current = requestAnimationFrame(frame);
  };

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <span
      onPointerEnter={runScramble}
      className="relative inline-block whitespace-nowrap"
    >
      <span className="opacity-0">{label}</span>
      <span aria-hidden="true" className="absolute top-0 left-0 whitespace-pre">
        {rendered}
      </span>
    </span>
  );
}

/* --------------------------------------------------------------------------
 * HoverCursor (#0a3bae dot morphing into pill badges) + ClickSpark Layer
 * ------------------------------------------------------------------------ */
function CursorPillContent({ text }: { text: string }) {
  if (text === "Drag") {
    return (
      <>
        {text}
        <LongArrowRightIcon className="h-[0.8em]" />
      </>
    );
  }
  if (text === "See how") {
    return (
      <>
        <BulbIcon className="h-[0.95em]" />
        {text}
      </>
    );
  }
  if (/^view\b/i.test(text)) {
    return (
      <>
        <EyeIcon className="h-[0.84em]" />
        {text}
      </>
    );
  }
  return <>{text}</>;
}

const CURSOR_LABEL_CLS =
  "flex items-center gap-1.5 px-4 font-rg-label text-[0.75rem] leading-none tracking-[0.05em] whitespace-nowrap uppercase";

export function HoverCursor({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLSpanElement | null>(null);
  const [label, setLabel] = useState("");
  const [hasLabel, setHasLabel] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);
  const [shown, setShown] = useState(false);
  const [pillW, setPillW] = useState(12);

  useLayoutEffect(() => {
    if (hasLabel && measureRef.current) {
      setPillW(measureRef.current.offsetWidth);
    } else {
      setPillW(12);
    }
  }, [label, hasLabel]);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const cursorEl = wrapRef.current;
    const rootEl = containerRef.current;
    if (!cursorEl || !rootEl) return;

    rootEl.setAttribute("data-rg-hovercursor", "on");
    const state = { text: "", active: false, hover: false, shown: false };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let vx = 0;
    let vy = 0;
    let rafId = 0;
    let running = false;
    let lastTime = 0;
    let initialized = false;

    const applyTransform = () => {
      cursorEl.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      vx += (-400 * (cx - tx) - 45 * vx) * dt;
      cx += vx * dt;
      vy += (-400 * (cy - ty) - 45 * vy) * dt;
      cy += vy * dt;
      applyTransform();
      if (
        Math.abs(tx - cx) < 0.1 &&
        Math.abs(ty - cy) < 0.1 &&
        Math.abs(vx) < 0.5 &&
        Math.abs(vy) < 0.5
      ) {
        cx = tx;
        cy = ty;
        vx = 0;
        vy = 0;
        applyTransform();
        running = false;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const inspectTarget = (el: EventTarget | null) => {
      const target = el as Element | null;
      const labelled = target?.closest?.("[data-cursor-label]") ?? null;
      const nextText = labelled?.getAttribute("data-cursor-label") ?? null;
      if (nextText) {
        if (state.text !== nextText) {
          state.text = nextText;
          setLabel(nextText);
        }
        if (!state.active) {
          state.active = true;
          setHasLabel(true);
        }
        if (state.hover) {
          state.hover = false;
          setHoverInteractive(false);
        }
      } else {
        if (state.active) {
          state.active = false;
          setHasLabel(false);
        }
        const overLink = !!target?.closest?.("a, button, [role='button']");
        if (overLink !== state.hover) {
          state.hover = overLink;
          setHoverInteractive(overLink);
        }
      }
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!initialized) {
        cx = tx;
        cy = ty;
        initialized = true;
        applyTransform();
      }
      if (reduced) {
        cx = tx;
        cy = ty;
        applyTransform();
      } else if (!running) {
        running = true;
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
      if (!state.shown) {
        state.shown = true;
        setShown(true);
      }
      inspectTarget(e.target);
    };

    let scrollTicking = false;
    const onScroll = () => {
      if (!scrollTicking && state.shown) {
        scrollTicking = true;
        requestAnimationFrame(() => {
          scrollTicking = false;
          inspectTarget(document.elementFromPoint(tx, ty));
        });
      }
    };

    const onEnter = () => {
      if (!state.shown) {
        state.shown = true;
        setShown(true);
      }
    };

    const onLeave = (e: PointerEvent) => {
      if (!e.relatedTarget) {
        state.shown = false;
        state.active = false;
        state.hover = false;
        setShown(false);
        setHasLabel(false);
        setHoverInteractive(false);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerenter", onEnter);
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerenter", onEnter);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(rafId);
      rootEl.removeAttribute("data-rg-hovercursor");
    };
  }, [containerRef]);

  const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[10000] [@media(pointer:coarse)]:hidden"
      style={{ opacity: shown ? 1 : 0, transition: "opacity 150ms ease" }}
    >
      <span
        ref={measureRef}
        aria-hidden="true"
        className={`invisible absolute ${CURSOR_LABEL_CLS}`}
      >
        {label ? <CursorPillContent text={label} /> : "."}
      </span>
      <div
        className="absolute top-0 left-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full bg-[var(--rg-accent)] text-[var(--rg-paper)]"
        style={{
          width: hasLabel ? pillW : hoverInteractive ? 44 : 12,
          height: hasLabel ? 34 : hoverInteractive ? 44 : 12,
          opacity: !hasLabel && hoverInteractive ? 0.3 : 1,
          transition: `width 380ms ${ease}, height 380ms ${ease}, opacity 200ms ease`,
        }}
      >
        <span
          className={CURSOR_LABEL_CLS}
          style={{
            opacity: hasLabel ? 1 : 0,
            transition: "opacity 140ms ease",
            transitionDelay: hasLabel ? "110ms" : "0ms",
          }}
        >
          <CursorPillContent text={label} />
        </span>
      </div>
    </div>
  );
}

interface SparkDot {
  x: number;
  y: number;
  angle: number;
  startTime: number;
}

export function ClickSparkLayer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<SparkDot[]>([]);
  const rafRef = useRef<number>(0);
  const runningRef = useRef(false);
  const dprRef = useRef(1);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const size = () => {
      dprRef.current = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dprRef.current);
      canvas.height = Math.round(window.innerHeight * dprRef.current);
      ctx.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0);
    };

    const clear = () => {
      canvas.width = 0;
      canvas.height = 0;
    };

    const tick = (now: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#0a3bae";
      sparksRef.current = sparksRef.current.filter((sp) => {
        const elapsed = now - sp.startTime;
        if (elapsed >= 500) return false;
        const t = elapsed / 500;
        const e = t * (2 - t);
        const r0 = e * 50;
        const len = 20 * (1 - e);
        const ux = Math.cos(sp.angle);
        const uy = Math.sin(sp.angle);
        ctx.beginPath();
        ctx.moveTo(sp.x + r0 * ux, sp.y + r0 * uy);
        ctx.lineTo(sp.x + (r0 + len) * ux, sp.y + (r0 + len) * uy);
        ctx.stroke();
        return true;
      });
      if (sparksRef.current.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        runningRef.current = false;
        clear();
      }
    };

    const onClick = (e: MouseEvent) => {
      const now = performance.now();
      for (let i = 0; i < 8; i++) {
        sparksRef.current.push({
          x: e.clientX,
          y: e.clientY,
          angle: (2 * Math.PI * i) / 8,
          startTime: now,
        });
      }
      try {
        navigator.vibrate?.(8);
      } catch {
        // ignore
      }
      try {
        const AudioCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (AudioCtor && !audioCtxRef.current) {
          audioCtxRef.current = new AudioCtor();
        }
        const ac = audioCtxRef.current;
        if (ac) {
          if (ac.state === "suspended") ac.resume().catch(() => {});
          const t = ac.currentTime;
          const osc = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(680, t);
          osc.frequency.exponentialRampToValueAtTime(430, t + 0.06);
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.exponentialRampToValueAtTime(0.048, t + 0.004);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
          osc.connect(gain).connect(ac.destination);
          osc.start(t);
          osc.stop(t + 0.1);
        }
      } catch {
        // ignore audio errors
      }
      if (!runningRef.current) {
        size();
        runningRef.current = true;
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const onResize = () => {
      if (runningRef.current) size();
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("click", onClick);
      cancelAnimationFrame(rafRef.current);
      runningRef.current = false;
      sparksRef.current = [];
      clear();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] h-full w-full"
    />
  );
}

/* --------------------------------------------------------------------------
 * TL;DR Mode Context, Toggles & Text Runner
 * ------------------------------------------------------------------------ */
interface TldrContextValue {
  on: boolean;
  toggle: () => void;
}

const TldrContext = createContext<TldrContextValue | null>(null);

export function TldrProvider({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(false);
  return (
    <TldrContext.Provider value={{ on, toggle: () => setOn((v) => !v) }}>
      <div data-rg-tldr={on ? "on" : "off"}>{children}</div>
    </TldrContext.Provider>
  );
}

export function TldrToggle({ className = "" }: { className?: string }) {
  const ctx = useContext(TldrContext);
  if (!ctx) return null;
  const { on, toggle } = ctx;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "TL;DR mode on, turn off" : "Turn on TL;DR mode"}
      className={`inline-flex shrink-0 cursor-pointer items-center gap-2 border px-5 py-3 font-rg-label text-[0.9375rem] tracking-[0.05em] whitespace-nowrap uppercase transition-colors duration-200 ${
        on
          ? "border-[var(--rg-accent)] bg-[var(--rg-accent)] text-[var(--rg-paper)]"
          : "border-[var(--rg-ink)] text-[var(--rg-ink)] hover:border-[var(--rg-accent)] hover:bg-[var(--rg-accent)] hover:text-[var(--rg-paper)]"
      } ${className}`}
    >
      TL;DR
      {on && (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="h-[0.9em] w-[0.9em] shrink-0"
        >
          <path
            d="M6 6 18 18M18 6 6 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  );
}

export function TldrFloating() {
  const ctx = useContext(TldrContext);
  const elRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sec = elRef.current?.closest("section");
    const target = sec?.querySelector("[data-rg-hiw-content]");
    if (!target) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const frac = e.intersectionRect.height / window.innerHeight;
          const full = e.intersectionRect.height >= e.boundingClientRect.height - 1;
          setVisible(e.isIntersecting && (frac >= 0.6 || full));
        }
      },
      { threshold: Array.from({ length: 51 }, (_, i) => i / 50) }
    );
    io.observe(target);
    return () => io.disconnect();
  }, []);

  if (!ctx) return null;
  const { on, toggle } = ctx;

  return (
    <div
      ref={elRef}
      className={`fixed inset-x-0 bottom-[calc(0.875rem+env(safe-area-inset-bottom))] z-30 flex justify-center transition-all duration-300 md:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <button
        type="button"
        onClick={toggle}
        aria-pressed={on}
        aria-label={on ? "TL;DR mode on, turn off" : "Turn on TL;DR mode"}
        className={`inline-flex min-h-11 items-center gap-2 border border-[var(--rg-hairline)] px-5 font-rg-label text-[0.8125rem] tracking-[0.05em] uppercase shadow-[0_2px_16px_rgba(28,27,23,0.16)] transition-colors duration-200 ${
          on
            ? "bg-[var(--rg-accent)] text-[var(--rg-paper)]"
            : "bg-[var(--rg-paper)] text-[var(--rg-ink)]"
        }`}
      >
        TL;DR
        {on && (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="h-[0.85em] w-[0.85em] shrink-0"
          >
            <path
              d="M6 6 18 18M18 6 6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>
    </div>
  );
}

export function SkimParagraph({
  runs,
  onNavigate,
}: {
  runs: TextRun[];
  onNavigate?: (page: RitikPageId, hash?: string) => void;
}) {
  return (
    <>
      {runs.map((run, idx) => (
        <span key={idx} data-rg-skim={run.key ? "keep" : "dim"}>
          {idx > 0 && !run.glue ? " " : ""}
          {run.page && onNavigate ? (
            <button
              type="button"
              data-cursor-label="See how"
              onClick={() => onNavigate(run.page as RitikPageId, run.hash)}
              className="cursor-pointer underline decoration-1 underline-offset-[3px] transition-colors duration-200 hover:text-[var(--rg-accent)]"
            >
              {run.text}
            </button>
          ) : (
            run.text
          )}
        </span>
      ))}
    </>
  );
}

/* --------------------------------------------------------------------------
 * DragStrip — 3x Cloned Pointer-Draggable Horizontal Strip with Inertia
 * ------------------------------------------------------------------------ */
export function DragStrip({
  tiles,
  className = "",
}: {
  tiles: StripTile[];
  className?: string;
}) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggedRef = useRef(false);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let offset = 0;
    let loopWidth = 0;
    let velocity = 0;
    let rafId = 0;
    let running = false;
    let inView = false;
    let lastTime = 0;
    let dragging = false;
    let pointerId: number | null = null;
    let lastX = 0;
    let lastMoveTime = 0;
    let startX = 0;
    let hovered = false;
    let speedMul = 1;

    const measure = () => {
      const children = track.children;
      const first = children[0] as HTMLElement | undefined;
      const secondSetFirst = children[children.length / 3] as HTMLElement | undefined;
      loopWidth = first && secondSetFirst ? secondSetFirst.offsetLeft - first.offsetLeft : 0;
      if (loopWidth > 0) offset = ((offset % loopWidth) + loopWidth) % loopWidth;
    };

    const apply = () => {
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    };

    const tick = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000 || 0);
      lastTime = now;
      if (!dragging && loopWidth > 0) {
        velocity *= Math.pow(0.94, 60 * dt);
        if (Math.abs(velocity) < 1) velocity = 0;
        const target = hovered ? 0 : 1;
        if (speedMul !== target) {
          const step = dt / 0.22;
          speedMul =
            target > speedMul
              ? Math.min(target, speedMul + step)
              : Math.max(target, speedMul - step);
        }
        offset += (30 * speedMul + velocity) * dt;
        offset = ((offset % loopWidth) + loopWidth) % loopWidth;
        apply();
      }
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reducedMotion) return;
      running = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    const blockNativeDrag = (e: DragEvent) => {
      if (dragging) e.preventDefault();
    };

    const absorbClick = (e: MouseEvent) => {
      if (draggedRef.current) {
        e.preventDefault();
        e.stopPropagation();
        draggedRef.current = false;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId || loopWidth <= 0) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      const now = performance.now();
      const dt = (now - lastMoveTime) / 1000;
      lastMoveTime = now;
      if (dt > 0) velocity = -dx / dt;
      if (Math.abs(e.clientX - startX) > 8) draggedRef.current = true;
      offset = (((offset - dx) % loopWidth) + loopWidth) % loopWidth;
      apply();
    };

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      pointerId = null;
      outer.style.cursor = "";
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      if (performance.now() - lastMoveTime > 120) velocity = 0;
      velocity = Math.max(-4000, Math.min(4000, velocity));
      window.setTimeout(() => {
        document.removeEventListener("click", absorbClick, { capture: true });
      }, 0);
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerId === pointerId) endDrag();
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (loopWidth <= 0) measure();
      dragging = true;
      draggedRef.current = false;
      pointerId = e.pointerId;
      lastX = e.clientX;
      startX = e.clientX;
      lastMoveTime = performance.now();
      velocity = 0;
      try {
        outer.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      outer.style.cursor = "grabbing";
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
      document.addEventListener("click", absorbClick, { capture: true });
    };

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== "touch") hovered = true;
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType !== "touch") hovered = false;
    };

    outer.addEventListener("pointerenter", onEnter);
    outer.addEventListener("pointerleave", onLeave);
    outer.addEventListener("pointerdown", onDown);
    outer.addEventListener("lostpointercapture", endDrag);
    document.addEventListener("dragstart", blockNativeDrag, { capture: true });

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          inView = e.isIntersecting;
          if (inView) {
            measure();
            start();
          } else {
            hovered = false;
            stop();
          }
        }
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(outer);

    const ro = new ResizeObserver(measure);
    ro.observe(track);

    const onVis = () => {
      if (document.hidden) stop();
      else if (inView) start();
    };
    document.addEventListener("visibilitychange", onVis);
    measure();
    apply();

    return () => {
      stop();
      endDrag();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      document.removeEventListener("dragstart", blockNativeDrag, { capture: true });
      document.removeEventListener("click", absorbClick, { capture: true });
      outer.removeEventListener("pointerenter", onEnter);
      outer.removeEventListener("pointerleave", onLeave);
      outer.removeEventListener("pointerdown", onDown);
      outer.removeEventListener("lostpointercapture", endDrag);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const copies = [false, true, true];

  return (
    <div
      ref={outerRef}
      data-work-strip="true"
      data-cursor-label="Drag"
      className={`w-full cursor-grab overflow-hidden touch-pan-y select-none ${className}`}
    >
      <div ref={trackRef} className="flex w-max">
        {copies.map((isClone, ci) =>
          tiles.map((tile, ti) => (
            <div
              key={`${isClone ? "c" : "o"}-${ci}-${ti}`}
              aria-hidden={isClone || undefined}
              className="relative mr-3 h-[calc((100vw-2.5rem)*0.625)] shrink-0 sm:mr-4 sm:h-[min(calc((100vw-4rem)*0.625),27rem)] lg:mr-6 lg:h-[min(27rem,calc(100svh-14rem))]"
            >
              <img
                src={tile.src}
                alt={isClone ? "" : tile.alt}
                width={tile.width}
                height={tile.height}
                draggable={false}
                className="h-full w-auto max-w-none object-contain"
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * WorkHeading — blurs behind passing strips
 * ------------------------------------------------------------------------ */
export function WorkHeading() {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [over, setOver] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let ticking = false;
    let current = false;

    const check = () => {
      const rect = el.getBoundingClientRect();
      const hits = Array.from(document.querySelectorAll("[data-work-strip]")).some(
        (strip) => {
          const sr = strip.getBoundingClientRect();
          return sr.top < rect.bottom && sr.bottom > rect.top;
        }
      );
      if (hits !== current) {
        current = hits;
        setOver(hits);
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        check();
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            window.addEventListener("scroll", onScroll, { passive: true });
            check();
          } else {
            window.removeEventListener("scroll", onScroll);
            if (current) {
              current = false;
              setOver(false);
            }
          }
        }
      },
      { rootMargin: "100px 0px" }
    );
    io.observe(el);
    check();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <h2
      ref={ref}
      className={`w-fit font-rg-display text-[1.5rem] leading-snug font-medium transition-[background-color,backdrop-filter] duration-200 ${
        over ? "-mx-3 -my-1.5 bg-[var(--rg-paper)]/70 px-3 py-1.5 backdrop-blur-[4px]" : ""
      }`}
    >
      Work
    </h2>
  );
}

/* --------------------------------------------------------------------------
 * ProjectVideo — Viewport Lazy Auto-Playing Looping Case Study Video + Replay
 * ------------------------------------------------------------------------ */
export function ProjectVideo({
  src,
  poster,
  width,
  height,
  caption,
  replay = false,
  className = "h-auto w-full",
}: {
  src: string;
  poster: string;
  width: number;
  height: number;
  caption?: string;
  replay?: boolean;
  className?: string;
}) {
  const vidRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = vidRef.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.controls = true;
      return;
    }

    const playObs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }
      },
      { threshold: 0.25 }
    );
    playObs.observe(v);
    return () => playObs.disconnect();
  }, [src]);

  const videoNode = (
    <video
      ref={vidRef}
      src={src}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="metadata"
      className={`border border-[var(--rg-hairline)] object-contain ${className}`}
    />
  );

  const wrapped = replay ? (
    <div className="relative">
      {videoNode}
      <button
        type="button"
        aria-label="Replay video from the start"
        data-cursor-label="Replay"
        onClick={() => {
          const v = vidRef.current;
          if (v) {
            v.currentTime = 0;
            v.play().catch(() => {});
          }
        }}
        className="absolute right-2 bottom-2 inline-flex size-7 cursor-pointer items-center justify-center border border-[var(--rg-hairline)] bg-[var(--rg-paper)]/85 text-[var(--rg-ink)] opacity-60 transition-opacity duration-150 after:absolute after:-inset-2 after:content-[''] hover:opacity-100 focus-visible:opacity-100"
      >
        <ReplayIcon className="text-[0.8125rem]" />
      </button>
    </div>
  ) : (
    videoNode
  );

  if (!caption) return wrapped;
  return (
    <figure>
      {wrapped}
      <figcaption className="mt-3 text-[0.9375rem] leading-[1.5] text-[var(--rg-muted)] italic">
        {caption}
      </figcaption>
    </figure>
  );
}

/* --------------------------------------------------------------------------
 * GalleryStrips — 2-row OpposingScreens Marquee + Lightbox Modal
 * ------------------------------------------------------------------------ */
const MODAL_BTN_CLS =
  "absolute bottom-5 z-10 inline-flex size-11 cursor-pointer items-center justify-center border border-[var(--rg-hairline)] bg-[var(--rg-paper)] text-[var(--rg-ink)] transition-colors duration-200 hover:border-[var(--rg-ink)] sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2";

function MarqueeRow({
  items,
  offset,
  direction,
  paused,
  zoomable,
  onOpen,
}: {
  items: ScreenItem[];
  offset: number;
  direction: "ltr" | "rtl";
  paused: boolean;
  zoomable: boolean;
  onOpen: (idx: number, trigger: HTMLElement) => void;
}) {
  return (
    <div className="group flex overflow-hidden">
      <div
        className={`flex w-max shrink-0 ${
          direction === "ltr" ? "rg-animate-marquee-ltr" : "rg-animate-marquee-rtl"
        }`}
        style={{ animationPlayState: paused ? "paused" : "running" }}
      >
        {[false, true].map((isClone, ci) =>
          items.map((item, idx) => {
            const cls = `relative mr-3 block h-[15rem] shrink-0 sm:mr-4 sm:h-[18rem] lg:h-[21rem] ${
              zoomable ? "cursor-pointer" : ""
            }`;
            if (zoomable) {
              return (
                <button
                  key={`${ci}-${idx}`}
                  type="button"
                  aria-hidden={isClone || undefined}
                  tabIndex={isClone ? -1 : undefined}
                  data-cursor-label="View"
                  onClick={(e) => onOpen(offset + idx, e.currentTarget)}
                  className={cls}
                >
                  <img
                    src={item.src}
                    alt={isClone ? "" : item.alt}
                    loading="lazy"
                    className="h-full w-auto border border-[var(--rg-hairline)]"
                  />
                </button>
              );
            }
            return (
              <div key={`${ci}-${idx}`} aria-hidden={isClone || undefined} className={cls}>
                <img
                  src={item.src}
                  alt={isClone ? "" : item.alt}
                  loading="lazy"
                  className="h-full w-auto border border-[var(--rg-hairline)]"
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export function GalleryStrips({ tiles }: { tiles: ScreenItem[] }) {
  const split = Math.ceil(tiles.length / 2);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [zoomable, setZoomable] = useState(false);
  const [inView, setInView] = useState(false);

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setZoomable(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) setInView(e.isIntersecting);
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const step = useCallback(
    (delta: number) => {
      setActiveIdx((prev) =>
        prev === null ? null : (prev + delta + tiles.length) % tiles.length
      );
    },
    [tiles.length]
  );

  const close = useCallback(() => {
    setActiveIdx(null);
    returnFocusRef.current?.focus();
  }, []);

  useEffect(() => {
    if (activeIdx === null) return;
    modalRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIdx, close, step]);

  const openModal = (idx: number, trigger: HTMLElement) => {
    returnFocusRef.current = trigger;
    setActiveIdx(idx);
  };

  const activeScreen = activeIdx !== null ? tiles[activeIdx] : null;

  return (
    <>
      <div
        ref={wrapRef}
        role="group"
        aria-label="Screens from shipped products"
        className="mt-8 flex flex-col gap-3 sm:gap-4"
      >
        <MarqueeRow
          items={tiles.slice(0, split)}
          offset={0}
          direction="ltr"
          paused={activeIdx !== null || !inView}
          zoomable={zoomable}
          onOpen={openModal}
        />
        <MarqueeRow
          items={tiles.slice(split)}
          offset={split}
          direction="rtl"
          paused={activeIdx !== null || !inView}
          zoomable={zoomable}
          onOpen={openModal}
        />
      </div>

      {activeScreen && (
        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-label="Screen viewer"
          tabIndex={-1}
          onClick={close}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[var(--rg-paper)]/95 px-4 pb-24 backdrop-blur-sm outline-none sm:pb-4"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-5 right-5 inline-flex size-11 cursor-pointer items-center justify-center border border-[var(--rg-hairline)] bg-[var(--rg-paper)] text-[var(--rg-ink)] transition-colors duration-200 hover:border-[var(--rg-ink)]"
          >
            <CloseIcon />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous screen"
            className={`right-1/2 mr-1.5 sm:right-auto sm:left-6 sm:mr-0 ${MODAL_BTN_CLS}`}
          >
            <ArrowLeftIcon />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full snap-x flex-col items-center overflow-x-auto overscroll-x-contain sm:w-auto sm:overflow-visible"
          >
            <img
              src={activeScreen.src}
              alt={activeScreen.alt}
              className="h-[60vh] w-auto max-w-none border border-[var(--rg-hairline)] object-contain sm:h-[min(78vh,calc((100vw-9rem)/1.7316))] sm:max-w-full"
            />
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next screen"
            className={`left-1/2 ml-1.5 sm:right-6 sm:left-auto sm:ml-0 ${MODAL_BTN_CLS}`}
          >
            <ArrowRightIcon />
          </button>
        </div>
      )}
    </>
  );
}
