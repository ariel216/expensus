"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building2, User, Eye, Edit } from "lucide-react"
import type { Unit, Person } from "@/lib/types"

interface UnitCardProps {
  unit: Unit
  owner?: Person
  tenant?: Person
  onView: () => void
}

const statusColors = {
  occupied: "default",
  vacant: "secondary",
  maintenance: "destructive",
} as const

const statusLabels = {
  occupied: "Ocupada",
  vacant: "Vacante",
  maintenance: "Mantenimiento",
}

const typeLabels = {
  apartment: "Departamento",
  office: "Oficina",
  commercial: "Comercial",
}

export function UnitCard({ unit, owner, tenant, onView }: UnitCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Unidad {unit.number}
          </CardTitle>
          <Badge variant={statusColors[unit.status]}>{statusLabels[unit.status]}</Badge>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Piso {unit.floor}</span>
          <span>•</span>
          <span>{typeLabels[unit.type]}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Superficie:</span>
            <p className="font-medium">{unit.surface} m²</p>
          </div>
          <div>
            <span className="text-muted-foreground">Coeficiente:</span>
            <p className="font-medium">{(unit.coOwnershipCoefficient * 100).toFixed(1)}%</p>
          </div>
        </div>

        <div className="space-y-2">
          {owner && (
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Propietario:</span>
              <span className="font-medium">{owner.name}</span>
            </div>
          )}
          {tenant && (
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Inquilino:</span>
              <span className="font-medium">{tenant.name}</span>
            </div>
          )}
        </div>

        <div className="flex gap-2 pt-2">
          <Button variant="outline" size="sm" onClick={onView} className="flex-1 bg-transparent">
            <Eye className="mr-2 h-4 w-4" />
            Ver Detalles
          </Button>
          <Button variant="outline" size="sm">
            <Edit className="mr-2 h-4 w-4" />
            Editar
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
