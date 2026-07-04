"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface FingerprintAnimationProps {
  status: "idle" | "scanning" | "success" | "error";
}

export function FingerprintAnimation({ status }: FingerprintAnimationProps) {
  const [scanLine, setScanLine] = useState(0);

  useEffect(() => {
    if (status !== "scanning") {
      return;
    }

    const id = setTimeout(() => setScanLine(0), 0);

    const interval = setInterval(() => {
      setScanLine((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 30);

    return () => {
      clearTimeout(id);
      clearInterval(interval);
    };
  }, [status]);

  return (
    <div className="relative w-32 h-32 mx-auto">
      <svg
        viewBox="0 0 100 100"
        className={cn(
          "w-full h-full transition-all duration-500",
          status === "success" && "drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]",
          status === "error" && "drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]"
        )}
      >
        {/* Outer ring */}
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          className={cn(
            "transition-colors duration-300",
            status === "idle" && "stroke-zinc-700",
            status === "scanning" && "stroke-blue-500/50",
            status === "success" && "stroke-green-500",
            status === "error" && "stroke-red-500"
          )}
          strokeWidth="1.5"
        />

        {/* Fingerprint ridges */}
        <g
          className={cn(
            "transition-colors duration-300",
            status === "idle" && "stroke-zinc-400",
            status === "scanning" && "stroke-blue-400",
            status === "success" && "stroke-green-400",
            status === "error" && "stroke-red-400"
          )}
          fill="none"
          strokeWidth="1.2"
          strokeLinecap="round"
        >
          {/* Arch 1 - outermost */}
          <path d="M50 25 C65 25 75 35 78 50" opacity="0.3" />
          <path d="M50 25 C35 25 25 35 22 50" opacity="0.3" />
          {/* Arch 2 */}
          <path d="M50 30 C62 30 70 38 73 50" opacity="0.5" />
          <path d="M50 30 C38 30 30 38 27 50" opacity="0.5" />
          {/* Arch 3 */}
          <path d="M50 35 C58 35 65 40 68 50" opacity="0.7" />
          <path d="M50 35 C42 35 35 40 32 50" opacity="0.7" />
          {/* Center arch */}
          <path d="M50 40 C55 40 60 44 62 50" opacity="0.9" />
          <path d="M50 40 C45 40 40 44 38 50" opacity="0.9" />
          {/* Bottom curves */}
          <path d="M50 55 C60 55 68 62 70 72" opacity="0.4" />
          <path d="M50 55 C40 55 32 62 30 72" opacity="0.4" />
          <path d="M50 60 C57 60 63 65 65 72" opacity="0.6" />
          <path d="M50 60 C43 60 37 65 35 72" opacity="0.6" />
          {/* Center loop */}
          <path d="M50 45 C53 45 55 48 55 52 C55 58 52 60 50 60 C48 60 45 58 45 52" opacity="0.8" />
          {/* Extra details */}
          <path d="M42 67 C44 63 47 62 50 62" opacity="0.4" />
          <path d="M58 67 C56 63 53 62 50 62" opacity="0.4" />
          <path d="M35 55 C37 52 40 50 44 49" opacity="0.3" />
          <path d="M65 55 C63 52 60 50 56 49" opacity="0.3" />
        </g>

        {/* Scan line */}
        {status === "scanning" && (
          <line
            x1="20"
            y1={20 + scanLine * 0.6}
            x2="80"
            y2={20 + scanLine * 0.6}
            stroke="#3B82F6"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity={0.8}
          >
            <animate
              attributeName="opacity"
              values="0.3;1;0.3"
              dur="1s"
              repeatCount="indefinite"
            />
          </line>
        )}

        {/* Success checkmark */}
        {status === "success" && (
          <g>
            <circle cx="50" cy="50" r="12" fill="rgba(34,197,94,0.15)" />
            <path
              d="M43 50 L48 55 L57 45"
              fill="none"
              stroke="#22C55E"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <animate
                attributeName="stroke-dasharray"
                from="0 20"
                to="20 0"
                dur="0.3s"
                fill="freeze"
              />
            </path>
          </g>
        )}

        {/* Error X */}
        {status === "error" && (
          <g>
            <circle cx="50" cy="50" r="12" fill="rgba(239,68,68,0.15)" />
            <path
              d="M44 44 L56 56 M56 44 L44 56"
              fill="none"
              stroke="#EF4444"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <animate
                attributeName="stroke-dasharray"
                from="0 20"
                to="20 0"
                dur="0.3s"
                fill="freeze"
              />
            </path>
          </g>
        )}
      </svg>
    </div>
  );
}
