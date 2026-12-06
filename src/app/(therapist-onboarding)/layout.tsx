import type { Metadata } from "next";
import { PendingTherapistSidebar } from "@/components/layout/PendingTherapistSidebar";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { SidebarDrawer } from "@/components/layout/SidebarDrawer";
import { RouteGuard } from "@/components/auth/RouteGuard";
import { SidebarProvider } from "@/contexts/SidebarContext";

export const metadata: Metadata = {
  title: "Therapist Application — Mindora",
};

export default function TherapistOnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteGuard requiredRole="PATIENT">
      <SidebarProvider>
        <div className="flex h-dvh flex-col bg-white md:flex-row">
          <MobileHeader logoHref="/join-as-therapist" />
          <SidebarDrawer>
            <PendingTherapistSidebar />
          </SidebarDrawer>
          <main className="min-h-0 flex-1 overflow-y-auto">{children}</main>
        </div>
      </SidebarProvider>
    </RouteGuard>
  );
}
