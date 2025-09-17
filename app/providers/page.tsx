import { Suspense } from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ProvidersHeader } from "@/components/providers/providers-header"
import { ProvidersContent } from "@/components/providers/providers-content"

export default function ProvidersPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <ProvidersHeader />
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <Suspense fallback={<div>Cargando proveedores...</div>}>
            <ProvidersContent />
          </Suspense>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
