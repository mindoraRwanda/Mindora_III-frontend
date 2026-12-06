"use client";

import { Menu } from "lucide-react";
import { MindoraLogo } from "@/components/brand/MindoraLogo";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { useSidebar } from "@/contexts/SidebarContext";

interface MobileHeaderProps {
  logoHref?: string;
}

export function MobileHeader({ logoHref = "/today" }: MobileHeaderProps) {
  const { toggle } = useSidebar();

  return (
    <header className="flex items-center justify-between bg-mindora-sidebar px-4 py-3 md:hidden">
      <button
        type="button"
        onClick={toggle}
        className="rounded-lg p-2 text-white/80 hover:bg-white/10 hover:text-white"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>
      <MindoraLogo variant="light" size="sm" href={logoHref} />
      <NotificationBell />
    </header>
  );
}
