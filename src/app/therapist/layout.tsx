import { RouteGuard } from "@/components/auth/RouteGuard";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { SidebarDrawer } from "@/components/layout/SidebarDrawer";
import { TherapistSidebar } from "@/components/layout/TherapistSidebar";
import { SidebarProvider } from "@/contexts/SidebarContext";

export default function TherapistLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteGuard requiredRole="THERAPIST">
      <SidebarProvider>
        <div className="flex h-dvh flex-col bg-white md:flex-row">
          <MobileHeader logoHref="/therapist" />
          <SidebarDrawer>
            <TherapistSidebar />
          </SidebarDrawer>
          <main className="min-h-0 flex-1 overflow-y-auto">{children}</main>
        </div>
      </SidebarProvider>
    </RouteGuard>
  );
}
