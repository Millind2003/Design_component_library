"use client";

import React from "react";

const EDGE_BLURS = [0.5, 1, 2, 4, 8, 16];

function BlurLayerGroup({ where }: { where: "top" | "bottom" }) {
  const n = EDGE_BLURS.length;
  const step = 100 / (n + 2);
  return (
    <>
      {EDGE_BLURS.map((blurPx, i) => {
        const last = i === n - 1;
        return (
          <span
            key={`${where}-${blurPx}`}
            style={
              {
                "--gn-b": `${blurPx}px`,
                "--gn-s0": `${i * step}%`,
                "--gn-s1": `${(i + 1) * step}%`,
                "--gn-s2": last ? "100%" : `${(i + 2) * step}%`,
                "--gn-s3": last ? "100%" : `${(i + 3) * step}%`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </>
  );
}

export function EdgeBlurBars({
  hideTop = false,
  hideBottom = false,
}: {
  hideTop?: boolean;
  hideBottom?: boolean;
}) {
  return (
    <>
      <div
        className="gn-edge-blur gn-edge-blur--top"
        style={{ opacity: hideTop ? 0 : 1 }}
        aria-hidden="true"
      >
        <BlurLayerGroup where="top" />
      </div>
      <div
        className="gn-edge-blur gn-edge-blur--bottom"
        style={{ opacity: hideBottom ? 0 : 1 }}
        aria-hidden="true"
      >
        <BlurLayerGroup where="bottom" />
      </div>
    </>
  );
}
