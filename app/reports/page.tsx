import { Suspense } from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ReportsHeader } from "@/components/reports/reports-header"
import { ReportsContent } from "@/components/reports/reports-content"

export default function ReportsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <ReportsHeader />
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <Suspense fallback={<div>Cargando reportes...</div>}>
            <ReportsContent />
          </Suspense>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
