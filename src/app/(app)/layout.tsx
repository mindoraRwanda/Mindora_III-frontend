import { AppSidebar } from "@/components/layout/AppSidebar";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { SidebarDrawer } from "@/components/layout/SidebarDrawer";
import { RouteGuard } from "@/components/auth/RouteGuard";
import { SidebarProvider } from "@/contexts/SidebarContext";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteGuard requiredRole="PATIENT">
      <SidebarProvider>
        <div className="flex h-dvh flex-col bg-white md:flex-row">
          <MobileHeader logoHref="/today" />
          <SidebarDrawer>
            <AppSidebar />
          </SidebarDrawer>
          <main className="min-h-0 flex-1 overflow-y-auto">{children}</main>
        </div>
      </SidebarProvider>
    </RouteGuard>
  );
}
