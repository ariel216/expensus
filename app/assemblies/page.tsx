import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { AssembliesHeader } from "@/components/assemblies/assemblies-header"
import { AssembliesContent } from "@/components/assemblies/assemblies-content"

export default function AssembliesPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <AssembliesHeader />
          <AssembliesContent />
        </div>
      </div>
    </SidebarProvider>
  )
}
