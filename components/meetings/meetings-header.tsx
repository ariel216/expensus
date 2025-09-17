"use client"

import { Button } from "@/components/ui/button"
import { Plus, Calendar } from "lucide-react"

export function MeetingsHeader() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Calendar className="h-6 w-6" />
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Asambleas</h1>
          <p className="text-muted-foreground">Gestiona las asambleas y reuniones del consorcio</p>
        </div>
      </div>
      <Button>
        <Plus className="mr-2 h-4 w-4" />
        Nueva Asamblea
      </Button>
    </div>
  )
}
