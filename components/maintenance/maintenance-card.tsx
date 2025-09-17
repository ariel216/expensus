"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Wrench, Building2, User, Calendar, Eye, DollarSign } from "lucide-react"
import type { MaintenanceRequest, Unit, Person, Provider } from "@/lib/types"

interface MaintenanceCardProps {
  request: MaintenanceRequest
  unit?: Unit
  requestedBy?: Person
  assignedProvider?: Provider
  onView: () => void
}

const statusColors = {
  pending: "secondary",
  "in-progress": "default",
  completed: "default",
  cancelled: "destructive",
} as const

const statusLabels = {
  pending: "Pendiente",
  "in-progress": "En Progreso",
  completed: "Completada",
  cancelled: "Cancelada",
}

const priorityColors = {
  low: "secondary",
  medium: "default",
  high: "default",
  urgent: "destructive",
} as const

const priorityLabels = {
  low: "Baja",
  medium: "Media",
  high: "Alta",
  urgent: "Urgente",
}

const categoryLabels = {
  plumbing: "Plomería",
  electrical: "Eléctrico",
  cleaning: "Limpieza",
  security: "Seguridad",
  elevator: "Ascensor",
  other: "Otro",
}

export function MaintenanceCard({ request, unit, requestedBy, assignedProvider, onView }: MaintenanceCardProps) {
  const isUrgent = request.priority === "urgent"
  const isCompleted = request.status === "completed"

  return (
    <Card className={`hover:shadow-md transition-shadow ${isUrgent ? "border-red-200" : ""}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Wrench className="h-5 w-5" />
            {request.title}
          </CardTitle>
          <div className="flex gap-1">
            <Badge variant={statusColors[request.status]}>{statusLabels[request.status]}</Badge>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={priorityColors[request.priority]} className="text-xs">
            {priorityLabels[request.priority]}
          </Badge>
          <span className="text-sm text-muted-foreground">•</span>
          <span className="text-sm text-muted-foreground">{categoryLabels[request.category]}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Descripción:</p>
          <p className="text-sm line-clamp-2">{request.description}</p>
        </div>

        <div className="space-y-2 text-sm">
          {unit && (
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Unidad:</span>
              <span className="font-medium">{unit.number}</span>
            </div>
          )}
          {requestedBy && (
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Solicitado por:</span>
              <span className="font-medium">{requestedBy.name}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Fecha:</span>
            <span className="font-medium">{request.requestedDate.toLocaleDateString()}</span>
          </div>
          {request.cost && (
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Costo:</span>
              <span className="font-medium">${request.cost.toLocaleString()}</span>
            </div>
          )}
        </div>

        {assignedProvider && (
          <div className="bg-muted/50 rounded-lg p-3">
            <p className="text-xs text-muted-foreground mb-1">Asignado a:</p>
            <p className="text-sm font-medium">{assignedProvider.name}</p>
            <p className="text-xs text-muted-foreground">{assignedProvider.service}</p>
          </div>
        )}

        {isCompleted && request.completedDate && (
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3">
            <p className="text-xs text-green-800 dark:text-green-200">
              Completado el {request.completedDate.toLocaleDateString()}
            </p>
          </div>
        )}

        <div className="pt-2">
          <Button variant="outline" size="sm" onClick={onView} className="w-full bg-transparent">
            <Eye className="mr-2 h-4 w-4" />
            Ver Detalles
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
