"use client";

import { useId } from "react";

// 几何装饰背景:网格 + 同心圆环 + 斜线 + 圆弧,低透明度,不与内容抢戏。
// variant: light(浅色区块)/ dark(深色区块)
export default function GeoBackdrop({
  variant = "light",
  className = "",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const dark = variant === "dark";
  const stroke = dark ? "#8fb0ff" : "#175ddc";
  const gridOpacity = dark ? 0.07 : 0.05;
  const lineOpacity = dark ? 0.22 : 0.12;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 810"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern
            id={`geo-grid-${uid}`}
            width="36"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M36 0H0V36"
              stroke={stroke}
              strokeOpacity={gridOpacity}
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="1440" height="810" fill={`url(#geo-grid-${uid})`} />

        {/* 右上同心圆环 */}
        <circle cx="1240" cy="60" r="200" stroke={stroke} strokeOpacity={lineOpacity} />
        <circle cx="1240" cy="60" r="290" stroke={stroke} strokeOpacity={lineOpacity * 0.6} />
        <circle cx="1240" cy="60" r="380" stroke={stroke} strokeOpacity={lineOpacity * 0.35} />
        <circle cx="1240" cy="60" r="7" fill={stroke} fillOpacity={dark ? 0.5 : 0.28} />

        {/* 左下大圆弧 */}
        <path
          d="M-160 810 A 470 470 0 0 1 310 340"
          stroke={stroke}
          strokeOpacity={lineOpacity}
        />
        <path
          d="M-240 810 A 560 560 0 0 1 320 250"
          stroke={stroke}
          strokeOpacity={lineOpacity * 0.55}
        />

        {/* 斜线组 */}
        <g stroke={stroke} strokeOpacity={lineOpacity * 0.75}>
          <path d="M1040 700 L1160 820" />
          <path d="M1090 670 L1210 790" />
          <path d="M1140 640 L1260 760" />
        </g>

        {/* 散点几何 */}
        <rect
          x="180"
          y="120"
          width="14"
          height="14"
          transform="rotate(18 187 127)"
          fill={stroke}
          fillOpacity={dark ? 0.35 : 0.18}
        />
        <circle cx="360" cy="640" r="5" fill={stroke} fillOpacity={dark ? 0.4 : 0.2} />
        <path d="M980 150 l12 20 h-24 z" fill={stroke} fillOpacity={dark ? 0.3 : 0.15} />
      </svg>
    </div>
  );
}
