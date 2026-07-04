"use client";

import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface MethodCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick: () => void;
  disabled?: boolean;
}

export function MethodCard({
  icon: Icon,
  title,
  description,
  onClick,
  disabled,
}: MethodCardProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "group relative w-full p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50",
        "hover:border-zinc-600 hover:bg-zinc-800/50 hover:shadow-lg hover:shadow-white/5",
        "active:scale-[0.98] transition-all duration-200",
        "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100",
        "text-left"
      )}
    >
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
          <Icon className="w-7 h-7 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="text-sm text-zinc-400 mt-0.5">{description}</p>
        </div>
        <div className="flex-shrink-0 w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center group-hover:border-zinc-500 transition-colors">
          <svg
            className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>
    </button>
  );
}
