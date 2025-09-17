import { Suspense } from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { MaintenanceHeader } from "@/components/maintenance/maintenance-header"
import { MaintenanceContent } from "@/components/maintenance/maintenance-content"

export default function MaintenancePage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <MaintenanceHeader />
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <Suspense fallback={<div>Cargando mantenimiento...</div>}>
            <MaintenanceContent />
          </Suspense>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
