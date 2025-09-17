import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Wrench, Building2, User, Calendar, Phone, Mail } from "lucide-react"
import type { MaintenanceRequest, Unit, Person, Provider } from "@/lib/types"

interface MaintenanceDialogProps {
  request: MaintenanceRequest
  unit?: Unit
  requestedBy?: Person
  assignedProvider?: Provider
  open: boolean
  onOpenChange: (open: boolean) => void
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

export function MaintenanceDialog({
  request,
  unit,
  requestedBy,
  assignedProvider,
  open,
  onOpenChange,
}: MaintenanceDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wrench className="h-5 w-5" />
            {request.title}
          </DialogTitle>
          <DialogDescription>Detalles completos de la solicitud de mantenimiento</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Request Information */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Información de la Solicitud</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Estado:</span>
                  <Badge variant={statusColors[request.status]}>{statusLabels[request.status]}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Prioridad:</span>
                  <Badge variant={priorityColors[request.priority]}>{priorityLabels[request.priority]}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Categoría:</span>
                  <span className="text-sm font-medium">{categoryLabels[request.category]}</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Solicitado:</span>
                  <span className="text-sm font-medium">{request.requestedDate.toLocaleDateString()}</span>
                </div>
                {request.completedDate && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Completado:</span>
                    <span className="text-sm font-medium">{request.completedDate.toLocaleDateString()}</span>
                  </div>
                )}
                {request.cost && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Costo:</span>
                    <span className="text-sm font-medium">${request.cost.toLocaleString()}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="mt-4">
              <span className="text-sm text-muted-foreground">Descripción:</span>
              <p className="mt-1 text-sm bg-muted/50 rounded-lg p-3">{request.description}</p>
            </div>
          </div>

          <Separator />

          {/* Unit and Requester Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {unit && (
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Unidad
                </h3>
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Número:</span>
                    <span className="font-medium">Unidad {unit.number}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Piso:</span>
                    <span className="font-medium">{unit.floor}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Tipo:</span>
                    <span className="font-medium">{unit.type}</span>
                  </div>
                </div>
              </div>
            )}

            {requestedBy && (
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Solicitante
                </h3>
                <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                  <div>
                    <span className="font-medium">{requestedBy.name}</span>
                    <Badge variant="outline" className="ml-2 text-xs">
                      {requestedBy.type === "owner" ? "Propietario" : "Inquilino"}
                    </Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{requestedBy.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{requestedBy.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Assigned Provider */}
          {assignedProvider && (
            <div>
              <h3 className="text-lg font-semibold mb-3">Proveedor Asignado</h3>
              <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{assignedProvider.name}</span>
                  <Badge variant="outline">{assignedProvider.service}</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>{assignedProvider.contact}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{assignedProvider.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{assignedProvider.email}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!assignedProvider && request.status === "pending" && (
            <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center">
              <Calendar className="mx-auto h-8 w-8 text-orange-600 mb-2" />
              <p className="text-sm text-orange-800 dark:text-orange-200">
                Esta solicitud está pendiente de asignación a un proveedor
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
