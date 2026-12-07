"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gahanSound } from "./sound";
import type { CarouselEffectId, ProjectCard } from "./types";

interface EffectCarouselCanvasProps {
  projects: ProjectCard[];
  effect: CarouselEffectId;
  initialIndex?: number;
  returning?: boolean;
  onIndexChange?: (index: number) => void;
  onOpenProject: (project: ProjectCard) => void;
  onReady?: () => void;
}

const CARD_W = 0.8;
const CARD_H = 1.0;
const DUST_COLS = 160;
const DUST_ROWS = 200;
const FOV = 32;
const DEPTH_RATIO = 0.515;
const MORPH_MS = 750;
const DRAG_BAND_PAD = 0.15;

const SETTINGS = {
  radius: 0.034,
  sheen: 0.14,
  fov: FOV,
  depthRatio: DEPTH_RATIO,
  zone: 0.4,
  flip: 1.0,
  flipCurve: 1.0,
  stretch: 2.0,
  flare: 0.62,
  flarePow: 1.8,
  aberration: 0.03,
  blur: 4.6,
  smear: 0.14,
  saturate: 0.45,
  rim: 0.9,
  rimWidth: 0.2,
  rimHue: 52,
  speedZone: 0.14,
  lensStart: 0.0,
  lensStrength: 0.5,
  lensPow: 1.6,
  lensCard: 0.8,
  lensGap: 0.035,
  lensShade: 0.3,
  drumRadius: 1.35,
  drumGap: 0.07,
  drumShade: 0.85,
  shStart: 0.0,
  shAmount: 0.6,
  shDist: 0.3,
  shRot: 1.6,
  shCurve: 1.3,
  thStart: 0.0,
  thAmount: 0.72,
  thCurve: 1.3,
  thSpan: 0.4,
  thDist: 1.05,
  thSwirl: 0.08,
  thNoise: 0.45,
  thEdge: 0.05,
  thAsh: 0.0,
  thSize: 1.5,
  motionBlur: 0.5,
  stiffness: 9,
  motion: 0.12,
  wheel: 1.0,
  bg: "#f2f2f2",
};

function seededRandom(seed: number): () => number {
  let state = seed | 0;
  return () => {
    state = (state + 1831565813) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

const NOISE_GLSL = `
float thHash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float thNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(thHash(i), thHash(i + vec2(1.0, 0.0)), u.x),
    mix(thHash(i + vec2(0.0, 1.0)), thHash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
float thField(vec2 uv, float side, float mixN) {
  float g = side > 0.0 ? 1.0 - uv.x : uv.x;
  float n = 0.5 * thNoise(uv * vec2(6.0, 7.5))
          + 0.3 * thNoise(uv * vec2(13.0, 15.0) + 3.1)
          + 0.2 * thNoise(uv * vec2(29.0, 33.0) + 7.7);
  return mix(g, n, mixN) * 0.96 + 0.02;
}
const vec3 TH_ASH = vec3(0.22, 0.19, 0.17);
`;

const CARD_VERTEX_SHADER = `
attribute vec2 aCen;
attribute vec4 aRnd;
uniform vec2 uSize;
uniform float uCurv;
uniform float uShatter;
uniform float uShDist;
uniform float uShRot;
varying vec2 vUv;
varying float vFacing;
varying float vShard;

mat3 axisAngle(vec3 a, float t) {
  float c = cos(t), s = sin(t), k = 1.0 - c;
  return mat3(
    c + a.x * a.x * k, a.y * a.x * k + a.z * s, a.z * a.x * k - a.y * s,
    a.x * a.y * k - a.z * s, c + a.y * a.y * k, a.z * a.y * k + a.x * s,
    a.x * a.z * k + a.y * s, a.y * a.z * k - a.x * s, c + a.z * a.z * k
  );
}

void main() {
  vUv = uv;
  vec3 p = position;
  vec3 n = vec3(0.0, 0.0, 1.0);
  vShard = 0.0;
  if (abs(uShatter) > 1e-4) {
    float amt = abs(uShatter);
    float side = sign(uShatter);
    vec3 c = vec3(aCen, 0.0);
    vec3 r2 = fract(aRnd.xyz * 7.31 + aRnd.w * 3.17);
    vec3 axis = normalize(aRnd.xyz - 0.5 + vec3(0.0, 0.0, 1e-3));
    mat3 R = axisAngle(axis, uShRot * amt * (aRnd.w - 0.5) * 2.0);
    vec2 dir = c.xy / max(length(c.xy), 1e-3);
    vec3 off = vec3(
      dir * (0.3 + 0.7 * r2.x) + vec2(side * (0.4 + 0.9 * r2.y), (r2.z - 0.5) * 0.5),
      (aRnd.w - 0.5) * 1.6
    );
    p = c + R * (p - c) + off * uShDist * amt;
    n = R * n;
    vShard = amt * (r2.z - 0.5);
  }
  if (abs(uCurv) > 1e-5) {
    float a = p.x * uCurv;
    float rr = 1.0 / uCurv + p.z;
    p.x = rr * sin(a);
    p.z = rr * cos(a) - 1.0 / uCurv;
    n = vec3(n.x * cos(a) + n.z * sin(a), n.y, -n.x * sin(a) + n.z * cos(a));
  }
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vFacing = abs(dot(normalize(normalMatrix * n), normalize(-mv.xyz)));
  gl_Position = projectionMatrix * mv;
}
`;

const CARD_FRAGMENT_SHADER = `${NOISE_GLSL}
uniform sampler2D map;
uniform float uThanos;
uniform float uThMix;
uniform float uThEdge;
uniform float uThAsh;
uniform vec2 uSize;
uniform vec3 uBg;
uniform float uRadius;
uniform float uSheen;
uniform float uAngle;
uniform float uFade;
uniform float uShade;
varying vec2 vUv;
varying float vFacing;
varying float vShard;

void main() {
  vec2 p = (vUv - 0.5) * uSize;
  vec2 q = abs(p) - (0.5 * uSize - uRadius);
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
  float aa = max(fwidth(d), 1e-5);
  vec4 tx = texture2D(map, vUv);
  float a = (1.0 - smoothstep(-aa, aa, d)) * tx.a;
  vec3 c = tx.rgb;
  c += (1.0 - smoothstep(0.0, 0.005, -d)) * 0.07;
  float s = sin(uAngle);
  float band = exp(-pow((vUv.x - 0.5 + (vUv.y - 0.5) * 0.4 + s * 0.8) * 2.6, 2.0));
  c += uSheen * abs(s) * band;
  c *= 1.0 + vShard * 0.3;
  c = mix(uBg, c, mix(1.0, pow(vFacing, 0.8), uShade));
  if (abs(uThanos) > 1e-4) {
    float tp = abs(uThanos);
    float tn = thField(vUv, sign(uThanos), uThMix);
    if (tn < tp) a = 0.0;
    float burn = 1.0 - smoothstep(tp, tp + uThEdge, tn);
    c = mix(c, TH_ASH, burn * 0.9 * uThAsh);
  }
  float alpha = a * uFade;
  gl_FragColor = vec4(c, alpha);
}
`;

const DUST_VERTEX_SHADER = `${NOISE_GLSL}
attribute vec2 aUv;
attribute vec4 aRnd;
uniform sampler2D map;
uniform vec2 uSize;
uniform float uRadius;
uniform float uThanos;
uniform float uThMix;
uniform float uSpan;
uniform float uDist;
uniform float uSwirl;
uniform float uAsh;
uniform float uPt;
uniform float uCell;
uniform float uViewH;
uniform float uFade;
varying vec4 vCol;

void main() {
  float p = abs(uThanos);
  float side = sign(uThanos);
  float n = thField(aUv, side, uThMix);
  float e = (p - n) / uSpan;
  vec2 q = (aUv - 0.5) * uSize;
  vec2 qq = abs(q) - (0.5 * uSize - uRadius);
  float d = length(max(qq, 0.0)) + min(max(qq.x, qq.y), 0.0) - uRadius;
  if (p < 1e-4 || e <= 0.0 || e >= 1.0 || d > 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    vCol = vec4(0.0);
    return;
  }
  vec3 dir = vec3(side * (0.5 + aRnd.x), 0.25 + 0.6 * aRnd.y, (aRnd.z - 0.5) * 0.8);
  vec3 sw = vec3(sin(e * 7.0 + aRnd.w * 6.2832), cos(e * 6.0 + aRnd.x * 6.2832), 0.0) * uSwirl;
  vec3 pos = vec3(q, 0.0) + dir * (e * e) * uDist + sw * e;
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(1.0, uCell * uPt * projectionMatrix[1][1] * 0.5 * uViewH / -mv.z * (1.0 - 0.55 * e) * (0.6 + 0.8 * aRnd.w));
  vec3 c = texture2D(map, aUv).rgb;
  c = mix(c, TH_ASH, clamp(uAsh * (0.35 + e), 0.0, 1.0));
  vCol = vec4(c, (1.0 - smoothstep(0.4, 1.0, e)) * uFade);
}
`;

const DUST_FRAGMENT_SHADER = `
varying vec4 vCol;
void main() {
  float r = length(gl_PointCoord - 0.5);
  gl_FragColor = vec4(vCol.rgb, vCol.a * (1.0 - smoothstep(0.3, 0.5, r)));
}
`;

const POST_VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const POST_FRAGMENT_SHADER = `
uniform sampler2D tScene;
uniform vec3 uBg;
uniform float uAspect;
uniform float uCenterY;
uniform int uModeA;
uniform int uModeB;
uniform float uMix;
uniform float uZone;
uniform float uK;
uniform float uFlare;
uniform float uFlarePow;
uniform float uAber;
uniform float uBlur;
uniform float uSmear;
uniform float uSat;
uniform float uRim;
uniform float uRimW;
uniform float uRimHue;
uniform float uMB;
uniform float uLensZoom;
uniform float uLensPow;
uniform float uLensShade;
uniform float uLensStart;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

vec2 zoneUv(vec2 uv, float t, float kScale, float mScale) {
  float kk = max(uK * kScale, 1e-3);
  float g = (1.0 - exp(-kk * t)) / kk;
  float ax = uZone + (1.0 - uZone) * g;
  float m = 1.0 + uFlare * mScale * pow(t, uFlarePow);
  return vec2(ax, uCenterY + (uv.y - uCenterY) / m);
}

vec3 fetchZone(vec2 uv, float s, float t, float mScale, float lod) {
  vec2 z = zoneUv(uv, t, 1.0, mScale);
  float dx = uSmear * (1.0 - uZone) * t * t;
  vec3 a = textureLod(tScene, vec2(0.5 + 0.5 * s * z.x, z.y), lod).rgb;
  vec3 b = textureLod(tScene, vec2(0.5 + 0.5 * s * (z.x - dx), z.y), lod).rgb;
  return 0.5 * (a + b);
}

vec3 zone(vec2 uv, float s, float t) {
  float lod = uBlur * t * t;
  float dx = uSmear * (1.0 - uZone) * t * t;
  vec3 acc = vec3(0.0);
  for (int c = 0; c < 3; c++) {
    float ch = float(c) - 1.0;
    vec2 z = zoneUv(uv, t, 1.0 + ch * uAber, 1.0 + ch * uAber * 2.0);
    float sum = 0.0;
    for (int i = 0; i < 4; i++) {
      float a2 = z.x - float(i) / 3.0 * dx;
      sum += textureLod(tScene, vec2(0.5 + 0.5 * s * a2, z.y), lod)[c];
    }
    acc[c] = sum * 0.25;
  }
  return acc;
}

float cover(vec3 c) {
  return clamp(distance(c, uBg) * 2.4, 0.0, 1.0);
}

vec3 hueShift(vec3 c, float a) {
  const vec3 k = vec3(0.57735);
  float ca = cos(a);
  return c * ca + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - ca);
}

vec3 vivid(vec3 c) {
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = max(mix(vec3(l), c, 1.7), 0.0);
  return clamp(c / max(max(c.r, max(c.g, c.b)), 0.2) * 0.96, 0.0, 1.0);
}

vec3 fxStretch(vec2 uv) {
  float sx = uv.x * 2.0 - 1.0;
  float t = clamp((abs(sx) - uZone) / max(1.0 - uZone, 1e-3), 0.0, 1.0);
  if (t <= 0.0) return textureLod(tScene, uv, 0.0).rgb;
  float s = sx < 0.0 ? -1.0 : 1.0;
  vec3 col = zone(uv, s, t);
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col = clamp(mix(vec3(l), col, 1.0 + uSat * t), 0.0, 1.0);
  if (uRim > 0.0) {
    float lod = uBlur * t * t;
    vec3 o1 = fetchZone(uv, s, t, 1.0 + uRimW, lod + 0.7);
    vec3 o2 = fetchZone(uv, s, t, 1.0 + 2.2 * uRimW, lod + 1.3);
    float c0 = cover(col);
    float c1 = cover(o1);
    float c2 = cover(o2);
    float r1 = clamp(c1 - c0, 0.0, 1.0);
    float r2 = clamp(c2 - max(c0, c1), 0.0, 1.0);
    vec3 h1 = vivid(hueShift(o1, -uRimHue));
    vec3 h2 = mix(vivid(hueShift(o2, -uRimHue * 1.35)), vec3(1.0), 0.4);
    float w = uRim * sqrt(t);
    col = mix(col, h1, clamp(r1 * w, 0.0, 1.0));
    col = mix(col, h2, clamp(r2 * w, 0.0, 1.0));
  }
  return col;
}

vec3 blurX(vec2 uv, float amt, float lod) {
  if (amt < 1e-4) return textureLod(tScene, uv, lod).rgb;
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 7; i++) {
    float f = float(i) / 6.0 - 0.5;
    acc += textureLod(tScene, uv + vec2(f * amt, 0.0), lod).rgb;
  }
  return acc / 7.0;
}

vec3 fxClean(vec2 uv) {
  return blurX(uv, uMB, 0.0);
}

vec3 fxBulge(vec2 uv) {
  vec2 c = vec2(0.5, uCenterY);
  vec2 p = (uv - c) * vec2(uAspect, 1.0);
  float R = 0.5 * uAspect;
  float r = length(p) / R;
  float rs = max(r - uLensStart, 0.0) / max(1.0 - uLensStart, 1e-3);
  float rp = pow(min(rs, 1.6), uLensPow);
  float m = mix(uLensZoom, 1.0, rp);
  float deriv = uLensZoom + (1.0 - uLensZoom) * (uLensPow + 1.0) * rp;
  vec2 q = c + (p * m) / vec2(uAspect, 1.0);
  vec3 col = blurX(q, uMB, log2(max(deriv, 1.0)));
  return mix(col, uBg, uLensShade * smoothstep(0.25, 1.05, r));
}

vec3 fx(int m, vec2 uv) {
  if (m == 0) return fxStretch(uv);
  if (m == 1) return fxClean(uv);
  return fxBulge(uv);
}

void main() {
  vec3 col = fx(uModeA, vUv);
  if (uMix > 0.0) col = mix(col, fx(uModeB, vUv), uMix);
  col += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`;

function createVoronoiCardGeometry(): THREE.BufferGeometry {
  const rand = seededRandom(5);
  const cols = 24;
  const rows = 28;
  const xs: number[] = [];
  const ys: number[] = [];

  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      let px = -CARD_W / 2 + (c * CARD_W) / cols;
      let py = -CARD_H / 2 + (r * CARD_H) / rows;
      if (r > 0 && r < rows) py += (rand() - 0.5) * 0.7 * (CARD_H / rows);
      if (c % 2 === 1) px += (rand() - 0.5) * 0.9 * (CARD_W / cols);
      xs.push(px);
      ys.push(py);
    }
  }

  const idxAt = (c: number, r: number) => r * (cols + 1) + c;
  const tris: Array<[number, number, number]> = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i0 = idxAt(c, r);
      const i1 = idxAt(c + 1, r);
      const i2 = idxAt(c, r + 1);
      const i3 = idxAt(c + 1, r + 1);
      if (rand() < 0.5) {
        tris.push([i0, i1, i3], [i0, i3, i2]);
      } else {
        tris.push([i0, i1, i2], [i1, i3, i2]);
      }
    }
  }

  const seeds: Array<[number, number]> = [];
  const seedCols = 5;
  const seedRows = 7;
  for (let r = 0; r < seedRows; r++) {
    for (let c = 0; c < seedCols; c++) {
      seeds.push([
        -CARD_W / 2 + ((c + 0.5 + (rand() - 0.5) * 0.8) * CARD_W) / seedCols,
        -CARD_H / 2 + ((r + 0.5 + (rand() - 0.5) * 0.8) * CARD_H) / seedRows,
      ]);
    }
  }

  const triCluster: number[] = [];
  const clusterAcc = seeds.map(() => [0, 0, 0]);
  for (const t of tris) {
    const cx = (xs[t[0]] + xs[t[1]] + xs[t[2]]) / 3;
    const cy = (ys[t[0]] + ys[t[1]] + ys[t[2]]) / 3;
    let best = 0;
    let bestDist = Infinity;
    seeds.forEach(([sx, sy], si) => {
      const d = (sx - cx) ** 2 + (sy - cy) ** 2;
      if (d < bestDist) {
        bestDist = d;
        best = si;
      }
    });
    triCluster.push(best);
    clusterAcc[best][0] += cx;
    clusterAcc[best][1] += cy;
    clusterAcc[best][2] += 1;
  }

  const clusterRand = seeds.map(() => [rand(), rand(), rand(), rand()]);
  const vertCount = tris.length * 3;
  const posArr = new Float32Array(vertCount * 3);
  const uvArr = new Float32Array(vertCount * 2);
  const cenArr = new Float32Array(vertCount * 2);
  const rndArr = new Float32Array(vertCount * 4);

  let vIdx = 0;
  tris.forEach((tri, ti) => {
    const cid = triCluster[ti];
    const acc = clusterAcc[cid];
    const cx = acc[2] > 0 ? acc[0] / acc[2] : 0;
    const cy = acc[2] > 0 ? acc[1] / acc[2] : 0;
    for (const vertId of tri) {
      posArr[vIdx * 3] = xs[vertId];
      posArr[vIdx * 3 + 1] = ys[vertId];
      posArr[vIdx * 3 + 2] = 0;
      uvArr[vIdx * 2] = (xs[vertId] + CARD_W / 2) / CARD_W;
      uvArr[vIdx * 2 + 1] = (ys[vertId] + CARD_H / 2) / CARD_H;
      cenArr[vIdx * 2] = cx;
      cenArr[vIdx * 2 + 1] = cy;
      rndArr.set(clusterRand[cid], vIdx * 4);
      vIdx++;
    }
  });

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
  geom.setAttribute("uv", new THREE.BufferAttribute(uvArr, 2));
  geom.setAttribute("aCen", new THREE.BufferAttribute(cenArr, 2));
  geom.setAttribute("aRnd", new THREE.BufferAttribute(rndArr, 4));
  return geom;
}

function createDustGeometry(): THREE.BufferGeometry {
  const rand = seededRandom(9);
  const total = DUST_COLS * DUST_ROWS;
  const posArr = new Float32Array(total * 3);
  const uvArr = new Float32Array(total * 2);
  const rndArr = new Float32Array(total * 4);
  let idx = 0;

  for (let r = 0; r < DUST_ROWS; r++) {
    for (let c = 0; c < DUST_COLS; c++) {
      const u = (c + 0.5 + (rand() - 0.5) * 0.6) / DUST_COLS;
      const v = (r + 0.5 + (rand() - 0.5) * 0.6) / DUST_ROWS;
      uvArr[idx * 2] = u;
      uvArr[idx * 2 + 1] = v;
      posArr[idx * 3] = (u - 0.5) * CARD_W;
      posArr[idx * 3 + 1] = (v - 0.5) * CARD_H;
      posArr[idx * 3 + 2] = 0;
      rndArr[idx * 4] = rand();
      rndArr[idx * 4 + 1] = rand();
      rndArr[idx * 4 + 2] = rand();
      rndArr[idx * 4 + 3] = rand();
      idx++;
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
  geom.setAttribute("aUv", new THREE.BufferAttribute(uvArr, 2));
  geom.setAttribute("aRnd", new THREE.BufferAttribute(rndArr, 4));
  return geom;
}

interface Placement {
  x: number;
  y: number;
  z: number;
  ry: number;
  scale: number;
  curv: number;
  shade: number;
  shatter: number;
  thanos: number;
  fade: number;
}

const DEFAULT_PLACEMENT: Placement = {
  x: 0,
  y: 0,
  z: 0,
  ry: 0,
  scale: 1,
  curv: 0,
  shade: 0,
  shatter: 0,
  thanos: 0,
  fade: 1,
};

const PLACEMENT_KEYS = Object.keys(DEFAULT_PLACEMENT) as Array<keyof Placement>;

interface StageLayout {
  D: number;
  depth: number;
  spacing: number;
  sideInner: number;
}

function basePlace(offset: number, layout: StageLayout): Partial<Placement> {
  const d = Math.abs(offset);
  return {
    x: Math.sign(offset) * (d <= 1 ? d * layout.spacing : layout.spacing * (1 + (d - 1) * 1.6)),
    z: -layout.depth * (d <= 1 ? d * d : 1 + 2 * (d - 1)),
    fade: 1 - smoothstep(1.15, 1.75, d),
  };
}

function placeEffect(effectId: CarouselEffectId, offset: number, layout: StageLayout): Placement {
  let partial: Partial<Placement>;
  if (effectId === "stretch") {
    partial = {
      ...basePlace(offset, layout),
      ry:
        Math.PI *
        SETTINGS.flip *
        Math.sign(offset) *
        Math.pow(Math.min(1, Math.abs(offset)), SETTINGS.flipCurve),
    };
  } else if (effectId === "bulge") {
    const scale = (SETTINGS.lensCard * (1 - SETTINGS.lensStrength)) / 0.64;
    partial = {
      x: offset * (CARD_W + SETTINGS.lensGap) * scale,
      scale,
      fade: 1 - smoothstep(2.3, 2.9, Math.abs(offset)),
    };
  } else if (effectId === "drum") {
    const r = SETTINGS.drumRadius;
    const theta = offset * ((CARD_W + SETTINGS.drumGap) / r);
    partial = {
      x: r * Math.sin(theta),
      z: r * Math.cos(theta) - r,
      ry: theta,
      curv: 1 / r,
      shade: SETTINGS.drumShade,
      fade: 1 - smoothstep(1.45, 1.75, Math.abs(theta)),
    };
  } else if (effectId === "shatter") {
    const s = Math.max(0, Math.abs(offset) - SETTINGS.shStart) / Math.max(0.001, 1 - SETTINGS.shStart);
    partial = {
      ...basePlace(offset, layout),
      shatter: Math.sign(offset) * SETTINGS.shAmount * Math.pow(s, SETTINGS.shCurve),
    };
  } else {
    const s = Math.max(0, Math.abs(offset) - SETTINGS.thStart) / Math.max(0.001, 1 - SETTINGS.thStart);
    partial = {
      ...basePlace(offset, layout),
      thanos: Math.sign(offset) * SETTINGS.thAmount * Math.pow(s, SETTINGS.thCurve),
    };
  }
  return { ...DEFAULT_PLACEMENT, ...partial };
}

function postModeOf(effectId: CarouselEffectId): number {
  if (effectId === "stretch") return 0;
  if (effectId === "bulge") return 3;
  return 1;
}

export function EffectCarouselCanvas({
  projects,
  effect,
  initialIndex = 0,
  returning = false,
  onIndexChange,
  onOpenProject,
  onReady,
}: EffectCarouselCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const cardBoxRef = useRef<{ left: number; right: number; top: number; bottom: number } | null>(null);
  const [cursorStyle, setCursorStyle] = useState<"default" | "pointer" | "grab" | "grabbing">("default");

  const effectRef = useRef<CarouselEffectId>(effect);
  const callbacksRef = useRef({ onIndexChange, onOpenProject, onReady });

  useEffect(() => {
    callbacksRef.current = { onIndexChange, onOpenProject, onReady };
  });

  const controllerRef = useRef<{
    setEffect: (nextEffect: CarouselEffectId) => void;
    go: (delta: number) => void;
    getCurrentIndex: () => number;
  } | null>(null);

  useEffect(() => {
    if (effectRef.current !== effect) {
      effectRef.current = effect;
      controllerRef.current?.setEffect(effect);
    }
  }, [effect]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(new THREE.Color(SETTINGS.bg), 1);
    const canvas = renderer.domElement;
    canvas.style.cssText =
      "display:block;width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none;";
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 100);
    const rt = new THREE.WebGLRenderTarget(2, 2, {
      samples: 4,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
      magFilter: THREE.LinearFilter,
    });

    const cardGeom = createVoronoiCardGeometry();
    const dustGeom = createDustGeometry();
    const bgUniform = { value: new THREE.Color(SETTINGS.bg) };
    const sizeUniform = { value: new THREE.Vector2(CARD_W, CARD_H) };
    const viewHUniform = { value: 1 };

    const postUniforms: Record<string, THREE.IUniform> = {
      tScene: { value: rt.texture },
      uBg: bgUniform,
      uAspect: { value: 1 },
      uCenterY: { value: 0.5 },
      uModeA: { value: postModeOf(effectRef.current) },
      uModeB: { value: postModeOf(effectRef.current) },
      uMix: { value: 0 },
      uZone: { value: 0.65 },
      uK: { value: SETTINGS.stretch },
      uFlare: { value: SETTINGS.flare },
      uFlarePow: { value: SETTINGS.flarePow },
      uAber: { value: SETTINGS.aberration },
      uBlur: { value: SETTINGS.blur },
      uSmear: { value: SETTINGS.smear },
      uSat: { value: SETTINGS.saturate },
      uRim: { value: SETTINGS.rim },
      uRimW: { value: SETTINGS.rimWidth },
      uRimHue: { value: THREE.MathUtils.degToRad(SETTINGS.rimHue) },
      uMB: { value: 0 },
      uLensZoom: { value: 1 - SETTINGS.lensStrength },
      uLensStart: { value: SETTINGS.lensStart },
      uLensPow: { value: SETTINGS.lensPow },
      uLensShade: { value: SETTINGS.lensShade },
    };

    const postScene = new THREE.Scene();
    const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const postQuad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        uniforms: postUniforms,
        vertexShader: POST_VERTEX_SHADER,
        fragmentShader: POST_FRAGMENT_SHADER,
        depthTest: false,
        depthWrite: false,
      })
    );
    postQuad.frustumCulled = false;
    postScene.add(postQuad);

    interface CardEntry {
      mesh: THREE.Mesh;
      mat: THREE.ShaderMaterial;
      tex: THREE.CanvasTexture;
      dust: THREE.Points;
      dmat: THREE.ShaderMaterial;
    }

    let entries: CardEntry[] = [];
    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const texScale = dpr >= 1.5 ? 1.25 : 1.0;

    const layout: StageLayout = { D: 3, depth: 1.5, spacing: 1.2, sideInner: 0.53 };
    let viewW = 1;
    let viewH = 1;
    let liftVal = 0.02;
    let hFracVal = 0.64;

    const fitViewport = () => {
      viewW = Math.max(1, host.clientWidth || window.innerWidth);
      viewH = Math.max(1, host.clientHeight || window.innerHeight);
      renderer.setSize(viewW, viewH, false);
      rt.setSize(Math.round(viewW * dpr), Math.round(viewH * dpr));

      const fEl = frameRef.current;
      const hostRect = host.getBoundingClientRect();
      const fRect = fEl ? fEl.getBoundingClientRect() : hostRect;
      const frameH = Math.max(1, fRect.height);

      const aspect = viewW / viewH;
      const tall = aspect < 0.85;
      liftVal = 0.5 - (fRect.top - hostRect.top + frameH / 2) / viewH;
      hFracVal = ((tall ? 0.88 : 0.64) * frameH) / viewH;
      const wFrac = tall ? 0.66 : 0.9;
      const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(FOV / 2));

      layout.D = Math.max(
        CARD_H / (2 * tanHalfFov * hFracVal),
        CARD_W / (2 * tanHalfFov * aspect * wFrac)
      );
      layout.depth = layout.D * DEPTH_RATIO;

      const centreHalf = CARD_W / 2 / (layout.D * tanHalfFov * aspect);
      const sideHalf = CARD_W / 2 / ((layout.D + layout.depth) * tanHalfFov * aspect);
      const gap = tall ? 20 / (viewW / 2) : Math.max(0, 1 - centreHalf - 2 * sideHalf);

      const sideX = centreHalf + gap + sideHalf;
      layout.sideInner = centreHalf + gap;
      layout.spacing = sideX * (layout.D + layout.depth) * tanHalfFov * aspect;

      const cw = (centreHalf * viewW) / 2;
      const ch = ((CARD_H / (2 * layout.D * tanHalfFov)) * viewH) / 2;
      const cy = fRect.top - hostRect.top + frameH / 2;
      cardBoxRef.current = {
        left: viewW / 2 - cw,
        right: viewW / 2 + cw,
        top: cy - ch,
        bottom: cy + ch,
      };

      camera.fov = FOV;
      camera.aspect = aspect;
      camera.position.set(0, 0, layout.D);
      camera.setViewOffset(viewW, viewH, 0, liftVal * viewH, viewW, viewH);
      camera.updateProjectionMatrix();

      postUniforms.uCenterY.value = 0.5 + liftVal;
      postUniforms.uAspect.value = aspect;
      viewHUniform.value = Math.round(viewH * dpr);
    };

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const INTRO_CARDS = 3;
    const totalProjects = projects.length;
    const bootIndex =
      returning || reduceMotion
        ? initialIndex
        : (((initialIndex - INTRO_CARDS) % totalProjects) + totalProjects) % totalProjects;

    let position = bootIndex;
    let target = bootIndex;
    let stiffness = returning || reduceMotion ? SETTINGS.stiffness : 30;
    let speed = 0;
    let dragging = false;
    let currentEffect: CarouselEffectId = effectRef.current;
    let nextEffect: CarouselEffectId = effectRef.current;
    let morphProgress = 1;
    let morphStart = 0;
    let disposed = false;
    let rafId = 0;
    let lastTime = performance.now();
    let lastSoundPos: number | null = null;
    let lastSoundT = performance.now();
    let soundSpeed = 0;
    let snapGoal: number | null = null;
    let snapFrom = 0;
    let snapArmed = false;

    const wrapIdx = (k: number) =>
      entries.length ? ((Math.round(k) % entries.length) + entries.length) % entries.length : 0;
    let reportedIdx = initialIndex;

    const renderFrame = () => {
      if (disposed) return;
      const n = entries.length;
      if (n > 0) {
        const tMorph =
          currentEffect === nextEffect
            ? 0
            : morphProgress < 0.5
              ? 4 * morphProgress * morphProgress * morphProgress
              : 1 - Math.pow(-2 * morphProgress + 2, 3) / 2;

        for (let i = 0; i < n; i++) {
          let off = (((i - position) % n) + n) % n;
          if (off >= n / 2) off -= n;
          const a = placeEffect(currentEffect, off, layout);
          if (tMorph > 0) {
            const b = placeEffect(nextEffect, off, layout);
            for (const key of PLACEMENT_KEYS) {
              a[key] += (b[key] - a[key]) * tMorph;
            }
          }
          const entry = entries[i];
          const vis = a.fade > 0.001;
          entry.mesh.visible = vis;
          entry.mesh.position.set(a.x, a.y, a.z);
          entry.mesh.rotation.set(0, a.ry, 0);
          entry.mesh.scale.set(a.scale, a.scale, 1);
          entry.dust.visible = vis && Math.abs(a.thanos) > 1e-4;
          if (entry.dust.visible) {
            entry.dmat.uniforms.uThanos.value = a.thanos;
            entry.dmat.uniforms.uFade.value = a.fade;
          }
          entry.mat.uniforms.uFade.value = a.fade;
          entry.mat.uniforms.uAngle.value = a.ry;
          entry.mat.uniforms.uCurv.value = a.curv;
          entry.mat.uniforms.uShade.value = a.shade;
          entry.mat.uniforms.uShatter.value = a.shatter;
          entry.mat.uniforms.uThanos.value = a.thanos;
        }

        postUniforms.uModeA.value = postModeOf(currentEffect);
        postUniforms.uModeB.value = postModeOf(nextEffect);
        postUniforms.uMix.value = tMorph;
      }

      const zoneBase = Math.min(0.97, layout.sideInner + SETTINGS.zone * (1 - layout.sideInner));
      postUniforms.uZone.value = Math.max(0.05, zoneBase - SETTINGS.speedZone * speed);
      postUniforms.uK.value = SETTINGS.stretch * (1 + speed);
      postUniforms.uFlare.value = SETTINGS.flare * (1 + 0.35 * speed);
      postUniforms.uSmear.value = SETTINGS.smear * (1 + speed);
      postUniforms.uMB.value = SETTINGS.motionBlur * speed * 0.05;

      renderer.setRenderTarget(rt);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.render(postScene, postCam);
    };

    const tickSound = (now: number) => {
      if (!gahanSound.isEnabled()) {
        lastSoundPos = position;
        return;
      }
      if (lastSoundPos !== null) {
        const dt = Math.max(0.008, (now - lastSoundT) / 1000);
        soundSpeed += (Math.abs(position - lastSoundPos) / dt - soundSpeed) * 0.35;
        if (Math.round(position) !== Math.round(lastSoundPos)) {
          const f = Math.min(1, soundSpeed / 10);
          gahanSound.play("swipe", { gain: 0.65 + 0.35 * f, rate: 0.96 + 0.12 * f });
        }
        const gap = Math.abs(target - position);
        const settling = !dragging && Math.abs(target - Math.round(target)) < 1e-6;
        if (!settling) snapGoal = null;
        else if (target !== snapGoal) {
          snapGoal = target;
          snapFrom = gap;
          snapArmed = gap > 0.003;
        }
        if (snapArmed && settling) {
          const closing = Math.max(0, (Math.abs(target - lastSoundPos) - gap) / dt);
          const ahead = closing > 0 ? (gap - snapFrom * 0.15) / closing : Infinity;
          if (gap <= snapFrom * 0.15 || ahead <= gahanSound.latency()) {
            gahanSound.play("snap");
            snapArmed = false;
          }
        }
      }
      lastSoundPos = position;
      lastSoundT = now;
    };

    const stepLoop = (now: number) => {
      rafId = 0;
      if (disposed) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const prevPos = position;
      const st = dragging ? 34 : stiffness;
      position += (target - position) * (1 - Math.exp(-dt * st));
      if (!dragging && Math.abs(target - position) < 1e-4) {
        position = target;
      }
      const vel = (position - prevPos) / dt;
      speed += (Math.min(Math.abs(vel) * SETTINGS.motion, 1.5) - speed) * (1 - Math.exp(-dt * 12));

      if (morphProgress < 1) {
        morphProgress = Math.min(1, (now - morphStart) / MORPH_MS);
        if (morphProgress >= 1) currentEffect = nextEffect;
      }

      tickSound(now);
      const moving = dragging || position !== target || speed > 0.002 || morphProgress < 1;
      renderFrame();

      if (moving) {
        rafId = window.requestAnimationFrame(stepLoop);
      } else {
        speed = 0;
        renderFrame();
      }
    };

    const wakeLoop = () => {
      if (!rafId && !disposed) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(stepLoop);
      }
    };

    const setTarget = (nextT: number) => {
      target = nextT;
      const idx = wrapIdx(nextT);
      if (idx !== reportedIdx) {
        reportedIdx = idx;
        callbacksRef.current.onIndexChange?.(idx);
      }
      wakeLoop();
    };

    controllerRef.current = {
      setEffect: (nextFx: CarouselEffectId) => {
        if (nextFx === nextEffect && morphProgress >= 1) return;
        currentEffect = nextEffect;
        nextEffect = nextFx;
        morphProgress = 0;
        morphStart = performance.now();
        wakeLoop();
      },
      go: (delta: number) => setTarget(Math.round(target) + delta),
      getCurrentIndex: () => wrapIdx(target),
    };

    fitViewport();

    // Load project card textures cleanly into canvas with high quality cover scaling
    let introStopped = false;
    let introRaf = 0;
    const introMountTime = performance.now();
    const stopIntro = () => {
      if (introStopped) return;
      introStopped = true;
      if (introRaf) window.cancelAnimationFrame(introRaf);
      stiffness = SETTINGS.stiffness;
    };

    const runIntroFlyIn = () => {
      if (returning || reduceMotion) return;
      const fromPos = bootIndex;
      let x = 0;
      let v = 0;
      let tStart: number | null = null;
      let tLast = 0;

      const frame = (now: number) => {
        if (disposed || introStopped) return;
        if (tStart === null) {
          tStart = now;
          tLast = now;
        }
        const elapsed = (now - tStart) / 1000;
        const dt = Math.min(0.05, (now - tLast) / 1000);
        tLast = now;
        const ramp = smoothstep(0, 0.4, elapsed);
        const goal = INTRO_CARDS * ramp;
        const sub = 8;
        const h = dt / sub;
        for (let i = 0; i < sub; i++) {
          v += (64 * (goal - x) - 2 * 0.75 * 8 * v) * h;
          x += v * h;
        }
        target = fromPos + x;
        wakeLoop();

        if (elapsed > 0.4 && Math.abs(INTRO_CARDS - x) < 0.002 && Math.abs(v) < 0.01) {
          setTarget(fromPos + INTRO_CARDS);
          window.setTimeout(stopIntro, 250);
        } else {
          introRaf = window.requestAnimationFrame(frame);
        }
      };

      const waitMs = Math.max(0, 650 - (performance.now() - introMountTime));
      window.setTimeout(() => {
        if (!disposed && !introStopped) {
          introRaf = window.requestAnimationFrame(frame);
        }
      }, waitMs);
    };

    Promise.allSettled(
      projects.map(
        (proj) =>
          new Promise<HTMLCanvasElement>((resolve, reject) => {
            const img = new Image();
            img.decoding = "async";
            img.onload = () => {
              const tw = Math.round(1024 * texScale);
              const th = Math.round(1280 * texScale);
              const c = document.createElement("canvas");
              c.width = tw;
              c.height = th;
              const ctx = c.getContext("2d");
              if (ctx) {
                const nw = img.naturalWidth || tw;
                const nh = img.naturalHeight || th;
                const scale = Math.max(tw / nw, th / nh);
                const dw = nw * scale;
                const dh = nh * scale;
                ctx.imageSmoothingQuality = "high";
                ctx.drawImage(img, (tw - dw) / 2, (th - dh) / 2, dw, dh);
              }
              resolve(c);
            };
            img.onerror = () => reject(new Error(`Failed card ${proj.image}`));
            img.src = proj.image;
          })
      )
    ).then((results) => {
      if (disposed) return;
      entries = results
        .filter((r): r is PromiseFulfilledResult<HTMLCanvasElement> => r.status === "fulfilled")
        .map((r) => {
          const tex = new THREE.CanvasTexture(r.value);
          tex.anisotropy = maxAniso;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          const mat = new THREE.ShaderMaterial({
            uniforms: {
              map: { value: tex },
              uSize: sizeUniform,
              uBg: bgUniform,
              uRadius: { value: 0 },
              uSheen: { value: SETTINGS.sheen },
              uAngle: { value: 0 },
              uFade: { value: 1 },
              uShade: { value: 0 },
              uCurv: { value: 0 },
              uShatter: { value: 0 },
              uShDist: { value: SETTINGS.shDist },
              uShRot: { value: SETTINGS.shRot },
              uThanos: { value: 0 },
              uThMix: { value: SETTINGS.thNoise },
              uThEdge: { value: SETTINGS.thEdge },
              uThAsh: { value: SETTINGS.thAsh },
            },
            vertexShader: CARD_VERTEX_SHADER,
            fragmentShader: CARD_FRAGMENT_SHADER,
            transparent: true,
            depthWrite: false,
            side: THREE.DoubleSide,
          });
          const mesh = new THREE.Mesh(cardGeom, mat);
          mesh.frustumCulled = false;

          const dmat = new THREE.ShaderMaterial({
            uniforms: {
              map: { value: tex },
              uSize: sizeUniform,
              uRadius: { value: 0 },
              uThanos: { value: 0 },
              uThMix: { value: SETTINGS.thNoise },
              uSpan: { value: SETTINGS.thSpan },
              uDist: { value: SETTINGS.thDist },
              uSwirl: { value: SETTINGS.thSwirl },
              uAsh: { value: SETTINGS.thAsh },
              uPt: { value: SETTINGS.thSize },
              uCell: { value: CARD_W / DUST_COLS },
              uViewH: viewHUniform,
              uFade: { value: 1 },
            },
            vertexShader: DUST_VERTEX_SHADER,
            fragmentShader: DUST_FRAGMENT_SHADER,
            transparent: true,
            depthWrite: false,
          });
          const dust = new THREE.Points(dustGeom, dmat);
          dust.frustumCulled = false;
          dust.renderOrder = 1;
          dust.visible = false;
          mesh.add(dust);
          scene.add(mesh);
          return { mesh, mat, tex, dust, dmat };
        });

      renderFrame();
      callbacksRef.current.onReady?.();
      runIntroFlyIn();
    });

    const zoneAt = (clientX: number, clientY: number): "card" | "drag" | null => {
      const box = cardBoxRef.current;
      if (!box) return null;
      const r = host.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      if (x >= box.left && x <= box.right) {
        return y >= box.top && y <= box.bottom ? "card" : null;
      }
      const pad = (box.bottom - box.top) * DRAG_BAND_PAD;
      if (y >= box.top - pad && y <= box.bottom + pad) return "drag";
      return null;
    };

    const dragPxPerCard = () => Math.max(120, viewW * 0.5 * layout.sideInner);

    let downX = 0;
    let downTarget = 0;
    let lastMoveX = 0;
    let lastMoveT = 0;
    let dragVel = 0;
    let dragDist = 0;
    let pointerPressed = false;
    let wheelTimer: number | null = null;

    const onPointerDown = (e: PointerEvent) => {
      const z = zoneAt(e.clientX, e.clientY);
      if (e.pointerType === "mouse" && !z) return;
      stopIntro();
      pointerPressed = e.button === 0;
      dragging = true;
      dragDist = 0;
      dragVel = 0;
      downX = lastMoveX = e.clientX;
      lastMoveT = e.timeStamp;
      downTarget = target;
      host.setPointerCapture(e.pointerId);
      setCursorStyle(z === "drag" ? "grabbing" : z === "card" ? "pointer" : "default");
      wakeLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - downX;
        dragDist = Math.max(dragDist, Math.abs(dx));
        target = downTarget - dx / dragPxPerCard();
        const dt = e.timeStamp - lastMoveT;
        if (dt > 0) {
          dragVel = dragVel * 0.6 + ((e.clientX - lastMoveX) / dt) * 0.4;
        }
        lastMoveX = e.clientX;
        lastMoveT = e.timeStamp;
        if (dragDist > 5) setCursorStyle("grabbing");
        wakeLoop();
        return;
      }
      const z = zoneAt(e.clientX, e.clientY);
      setCursorStyle(z === "card" ? "pointer" : z === "drag" ? "grab" : "default");
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (e.timeStamp - lastMoveT > 90) dragVel = 0;
      if (dragDist < 6 && pointerPressed) {
        const z = zoneAt(e.clientX, e.clientY);
        if (z === "card") {
          const activeProj = projects[wrapIdx(target)];
          if (activeProj) {
            gahanSound.play("select");
            callbacksRef.current.onOpenProject(activeProj);
          }
        } else {
          const r = host.getBoundingClientRect();
          const f = (e.clientX - r.left) / r.width;
          const rounded = Math.round(target);
          setTarget(f < 0.33 ? rounded - 1 : f > 0.67 ? rounded + 1 : rounded);
        }
      } else {
        const momentum =
          Math.abs(dragVel) < 0.25
            ? 0
            : Math.max(-2, Math.min(2, (-dragVel * 1000) / dragPxPerCard() * 0.16));
        setTarget(Math.round(target + momentum));
      }
      pointerPressed = false;
      const z = zoneAt(e.clientX, e.clientY);
      setCursorStyle(z === "card" ? "pointer" : z === "drag" ? "grab" : "default");
      wakeLoop();
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      stopIntro();
      const mult = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? viewH : 1;
      const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * mult;
      target += (delta * SETTINGS.wheel) / dragPxPerCard();
      if (wheelTimer !== null) window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => setTarget(Math.round(target)), 130);
      wakeLoop();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stopIntro();
        setTarget(Math.round(target) + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stopIntro();
        setTarget(Math.round(target) - 1);
      } else if (e.key === "Enter") {
        const activeProj = projects[wrapIdx(target)];
        if (activeProj) {
          gahanSound.play("select");
          callbacksRef.current.onOpenProject(activeProj);
        }
      }
    };

    const ro = new ResizeObserver(() => {
      fitViewport();
      renderFrame();
    });
    ro.observe(host);
    if (frameRef.current) ro.observe(frameRef.current);

    host.addEventListener("pointerdown", onPointerDown);
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerup", onPointerUp);
    host.addEventListener("pointercancel", onPointerUp);
    host.addEventListener("wheel", onWheel, { passive: false });
    host.addEventListener("keydown", onKeyDown);

    return () => {
      disposed = true;
      if (introRaf) window.cancelAnimationFrame(introRaf);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (wheelTimer !== null) window.clearTimeout(wheelTimer);
      ro.disconnect();
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerup", onPointerUp);
      host.removeEventListener("pointercancel", onPointerUp);
      host.removeEventListener("wheel", onWheel);
      host.removeEventListener("keydown", onKeyDown);

      for (const entry of entries) {
        scene.remove(entry.mesh);
        entry.tex.dispose();
        entry.mat.dispose();
        entry.dmat.dispose();
      }
      cardGeom.dispose();
      dustGeom.dispose();
      postQuad.geometry.dispose();
      (postQuad.material as THREE.Material).dispose();
      rt.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [projects, initialIndex, returning]);

  return (
    <div className="absolute inset-0 z-10">
      <div
        ref={frameRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute left-0 right-0 top-[220px] sm:top-[330px] lg:top-[144px] bottom-[72px] sm:bottom-[34px]"
      />
      <div
        ref={hostRef}
        tabIndex={0}
        aria-label="Projects carousel — drag, scroll, or use arrow keys; click center card to open"
        className="absolute inset-0 outline-none"
        style={{ cursor: cursorStyle }}
      />
    </div>
  );
}
