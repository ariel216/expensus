import { Suspense } from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ExpensesHeader } from "@/components/expenses/expenses-header"
import { ExpensesContent } from "@/components/expenses/expenses-content"

export default function ExpensesPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <ExpensesHeader />
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <Suspense fallback={<div>Cargando expensas...</div>}>
            <ExpensesContent />
          </Suspense>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
