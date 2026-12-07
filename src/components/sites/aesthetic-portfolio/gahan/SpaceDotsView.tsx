"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { BackArrowIcon } from "./icons";
import type { GahanPageId } from "./types";

interface SpaceDotsViewProps {
  onNavigate: (page: GahanPageId) => void;
}

function pseudoNoise3D(x: number, y: number, z: number): number {
  return (
    Math.sin(x * 1.7 + y * 1.3 + z * 1.1) * 0.45 +
    Math.cos(y * 2.3 - z * 1.9 + x * 0.9) * 0.35 +
    Math.sin(z * 3.1 + x * 2.7 - y * 1.4) * 0.2
  );
}

export function SpaceDotsView({ onNavigate }: SpaceDotsViewProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);
  const [modeNote, setModeNote] = useState("Click start visualiser (Mic or synth drive)");
  const analyserRef = useRef<{ analyser: AnalyserNode; data: Uint8Array<ArrayBuffer> } | null>(null);
  const activeRef = useRef(false);

  const handleStart = async () => {
    activeRef.current = true;
    setStarted(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new AudioContext();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      src.connect(analyser);
      analyserRef.current = {
        analyser,
        data: new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount)),
      };
      setModeNote("Live microphone FFT active — drag sphere to orbit");
    } catch {
      setModeNote("Procedural cosmic synth active — drag sphere to orbit");
    }
  };

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      host.clientWidth / Math.max(1, host.clientHeight),
      0.1,
      1000
    );
    camera.position.z = 2;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.setClearColor(0x000000, 1);
    host.appendChild(renderer.domElement);

    // 1. Fibonacci Sphere Particles (12,000)
    const PARTICLE_COUNT = 12000;
    const spherePos = new Float32Array(PARTICLE_COUNT * 3);
    const sphereBase = new Float32Array(PARTICLE_COUNT * 3);
    const radius = 0.8;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const phi = Math.acos(1 - 2 * (i / PARTICLE_COUNT));
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      spherePos[i * 3] = sphereBase[i * 3] = x;
      spherePos[i * 3 + 1] = sphereBase[i * 3 + 1] = y;
      spherePos[i * 3 + 2] = sphereBase[i * 3 + 2] = z;
    }
    const sphereGeom = new THREE.BufferGeometry();
    sphereGeom.setAttribute("position", new THREE.BufferAttribute(spherePos, 3));
    const sphereMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.004,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
    });
    const spherePoints = new THREE.Points(sphereGeom, sphereMat);
    scene.add(spherePoints);

    // 2. Starfield (4,000)
    const STAR_COUNT = 4000;
    const STAR_SPREAD = 25;
    const starPos = new Float32Array(STAR_COUNT * 3);
    const starSizes = new Float32Array(STAR_COUNT);
    let seed = 42;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < STAR_COUNT; i++) {
      const th = rand() * Math.PI * 2;
      const r = STAR_SPREAD * (0.15 + 0.85 * Math.pow(rand(), 0.5));
      const z = (rand() * 2 - 1) * STAR_SPREAD;
      starPos[i * 3] = Math.cos(th) * r;
      starPos[i * 3 + 1] = Math.sin(th) * r;
      starPos[i * 3 + 2] = z;
      starSizes[i] = rand() * 0.3 + 0.2;
    }
    const starGeom = new THREE.BufferGeometry();
    starGeom.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    starGeom.setAttribute("size", new THREE.BufferAttribute(starSizes, 1));
    const starMat = new THREE.ShaderMaterial({
      uniforms: {
        color: { value: new THREE.Color(0xffffff) },
        time: { value: 0 },
      },
      vertexShader: `
        attribute float size;
        varying float vAlpha;
        uniform float time;
        void main() {
          vec3 pos = position;
          pos.z = mod(pos.z + time, 25.0) - 12.5;
          float depth = (25.0 + pos.z) / 25.0;
          vAlpha = smoothstep(0.0, 0.3, depth) * (1.0 - smoothstep(0.7, 1.0, depth));
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = size * (250.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          gl_FragColor = vec4(color, vAlpha * (1.0 - d * 2.0));
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeom, starMat);
    scene.add(stars);

    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    const vel = { x: 0, y: 0.004 };
    const onDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      vel.y = dx * 0.005;
      vel.x = dy * 0.005;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth;
      const h = Math.max(1, host.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    host.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("resize", onResize);

    let raf = 0;
    let distortion = 0;
    const t0 = performance.now();

    const animate = (now: number) => {
      raf = window.requestAnimationFrame(animate);
      const t = (now - t0) / 1000;

      let bass = 0.25 + 0.15 * Math.sin(t * 2.1);
      if (analyserRef.current) {
        const { analyser, data } = analyserRef.current;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < 6; i++) sum += data[i];
        bass = Math.max(0.08, sum / (6 * 255));
      } else if (!activeRef.current) {
        bass = 0.08;
      }

      distortion += (bass - distortion) * 0.15;
      starMat.uniforms.time.value += 0.015 + distortion * 0.04;

      const posAttr = sphereGeom.getAttribute("position") as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const bx = sphereBase[i * 3];
        const by = sphereBase[i * 3 + 1];
        const bz = sphereBase[i * 3 + 2];
        const n = pseudoNoise3D(bx * 2.4 + t * 0.8, by * 2.4 - t * 0.6, bz * 2.4);
        const disp = 1 + distortion * 0.45 * n;
        arr[i * 3] = bx * disp;
        arr[i * 3 + 1] = by * disp;
        arr[i * 3 + 2] = bz * disp;
      }
      posAttr.needsUpdate = true;

      spherePoints.rotation.x += vel.x;
      spherePoints.rotation.y += vel.y;
      if (!dragging) {
        vel.x *= 0.95;
        vel.y = vel.y * 0.95 + 0.003 * 0.05;
      }

      renderer.render(scene, camera);
    };
    raf = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(raf);
      host.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", onResize);
      sphereGeom.dispose();
      sphereMat.dispose();
      starGeom.dispose();
      starMat.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="gn-root fixed inset-0 bg-black text-white overflow-hidden">
      <div ref={hostRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />

      <button
        type="button"
        onClick={() => onNavigate("audioviz")}
        className="fixed top-6 left-6 z-20 inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-[14px] backdrop-blur-md transition-colors cursor-pointer"
      >
        <BackArrowIcon className="w-5 h-5 invert" />
        <span>AudioViz</span>
      </button>

      {!started && (
        <div className="fixed inset-0 z-10 flex flex-col items-center justify-center gap-4 pointer-events-none">
          <button
            type="button"
            onClick={() => void handleStart()}
            className="pointer-events-auto px-5 py-2.5 rounded-[8px] bg-[#262626] hover:bg-[#343434] text-white text-[14px] font-medium tracking-[-0.01em] border border-white/10 transition-all cursor-pointer"
          >
            start visualiser
          </button>
          <p className="text-[12px] text-white/50">{modeNote}</p>
        </div>
      )}

      {started && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full bg-white/10 text-white/75 text-[12px] backdrop-blur-md">
          {modeNote}
        </div>
      )}
    </div>
  );
}
