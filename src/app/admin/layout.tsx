import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { SidebarDrawer } from "@/components/layout/SidebarDrawer";
import { RouteGuard } from "@/components/auth/RouteGuard";
import { SidebarProvider } from "@/contexts/SidebarContext";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteGuard requiredRole="ADMIN">
      <SidebarProvider>
        <div className="flex h-dvh flex-col bg-white md:flex-row">
          <MobileHeader logoHref="/admin" />
          <SidebarDrawer>
            <AdminSidebar />
          </SidebarDrawer>
          <main className="min-h-0 flex-1 overflow-y-auto">{children}</main>
        </div>
      </SidebarProvider>
    </RouteGuard>
  );
}
