"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { useSidebar } from "@/contexts/SidebarContext";
import { cn } from "@/lib/utils";

interface SidebarDrawerProps {
  children: React.ReactNode;
}

export function SidebarDrawer({ children }: SidebarDrawerProps) {
  const { open, close } = useSidebar();

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Prevent body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Desktop: static sidebar */}
      <div className="hidden md:flex">{children}</div>

      {/* Mobile: drawer overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 md:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        {/* Backdrop */}
        <div
          className={cn(
            "absolute inset-0 bg-black/50 transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0"
          )}
          onClick={close}
          aria-hidden="true"
        />

        {/* Sliding panel */}
        <div
          className={cn(
            "absolute inset-y-0 left-0 w-[260px] transform transition-transform duration-300 ease-in-out",
            open ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <button
            type="button"
            onClick={close}
            className={cn(
              "absolute right-3 top-4 z-50 rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white transition-opacity duration-300",
              open ? "opacity-100" : "opacity-0"
            )}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
          {children}
        </div>
      </div>
    </>
  );
}
