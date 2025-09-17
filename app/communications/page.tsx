import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { CommunicationsHeader } from "@/components/communications/communications-header"
import { CommunicationsContent } from "@/components/communications/communications-content"

export default function CommunicationsPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <CommunicationsHeader />
          <CommunicationsContent />
        </div>
      </div>
    </SidebarProvider>
  )
}
