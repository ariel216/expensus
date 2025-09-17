import { Suspense } from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { UnitsHeader } from "@/components/units/units-header"
import { UnitsContent } from "@/components/units/units-content"

export default function UnitsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <UnitsHeader />
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <Suspense fallback={<div>Cargando unidades...</div>}>
            <UnitsContent />
          </Suspense>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
