"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { COMMON } from "@/lib/strings";

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function BottomSheet({ open, onClose, title, children }: BottomSheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-b3-ink/40 md:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="b3-sheet-elevation w-full max-w-lg rounded-t-sheet border border-b3-line bg-b3-paper p-4 md:rounded-card md:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-b3-line pb-3">
          <h3 className="font-display text-card-title font-extrabold text-b3-ink">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="b3-tap inline-flex items-center justify-center rounded-control text-b3-muted hover:text-b3-ink"
            aria-label={COMMON.close}
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>
        <div className="pt-4 max-h-[75vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
