"use client"

import { Button } from "@/components/ui/button"
import { Plus, Users } from "lucide-react"

export function PeopleHeader() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Users className="h-6 w-6" />
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Propietarios e Inquilinos</h1>
          <p className="text-muted-foreground">Gestiona la información de propietarios e inquilinos del edificio</p>
        </div>
      </div>
      <Button>
        <Plus className="mr-2 h-4 w-4" />
        Nueva Persona
      </Button>
    </div>
  )
}
