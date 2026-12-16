"use client";

import { setMotionChoice, useMotion } from "@/lib/motion";

export function MotionToggle({ className = "" }: { className?: string }) {
  const { reduced } = useMotion();
  return (
    <button
      type="button"
      className={`btn-text ${className}`}
      onClick={() => setMotionChoice(reduced ? "full" : "reduced")}
    >
      {reduced ? "Turn on full motion" : "Reduce motion"}
    </button>
  );
}
