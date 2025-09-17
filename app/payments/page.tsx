import { Suspense } from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { PaymentsHeader } from "@/components/payments/payments-header"
import { PaymentsContent } from "@/components/payments/payments-content"

export default function PaymentsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <PaymentsHeader />
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <Suspense fallback={<div>Cargando pagos...</div>}>
            <PaymentsContent />
          </Suspense>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
