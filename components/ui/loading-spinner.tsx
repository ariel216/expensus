import { Building } from "lucide-react"
import { cn } from "@/lib/utils"

interface LoadingSpinnerProps {
  className?: string
  size?: "sm" | "md" | "lg"
}

export function LoadingSpinner({ className, size = "md" }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8",
  }

  return (
    <div className={cn("flex items-center justify-center", className)}>
      <Building className={cn("animate-pulse text-primary", sizeClasses[size])} />
    </div>
  )
}

export function LoadingPage() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Building className="h-12 w-12 animate-pulse text-primary" />
        <p className="text-sm text-muted-foreground">Cargando sistema...</p>
      </div>
    </div>
  )
}
