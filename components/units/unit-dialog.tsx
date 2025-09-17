import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Building2, User, Phone, Mail, FileText } from "lucide-react"
import type { Unit, Person } from "@/lib/types"

interface UnitDialogProps {
  unit: Unit
  owner?: Person
  tenant?: Person
  open: boolean
  onOpenChange: (open: boolean) => void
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

export function UnitDialog({ unit, owner, tenant, open, onOpenChange }: UnitDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Unidad {unit.number} - Detalles
          </DialogTitle>
          <DialogDescription>Información completa de la unidad y sus ocupantes</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Unit Information */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Información de la Unidad</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Estado:</span>
                  <Badge variant={statusColors[unit.status]}>{statusLabels[unit.status]}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Tipo:</span>
                  <span className="text-sm font-medium">{typeLabels[unit.type]}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Piso:</span>
                  <span className="text-sm font-medium">{unit.floor}</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Superficie:</span>
                  <span className="text-sm font-medium">{unit.surface} m²</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Coeficiente:</span>
                  <span className="text-sm font-medium">{(unit.coOwnershipCoefficient * 100).toFixed(1)}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Creada:</span>
                  <span className="text-sm font-medium">{unit.createdAt.toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Owner Information */}
          {owner && (
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <User className="h-5 w-5" />
                Propietario
              </h3>
              <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{owner.name}</span>
                  <Badge variant="outline">Propietario</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{owner.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{owner.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span>DNI: {owner.document}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tenant Information */}
          {tenant && (
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <User className="h-5 w-5" />
                Inquilino
              </h3>
              <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{tenant.name}</span>
                  <Badge variant="outline">Inquilino</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{tenant.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{tenant.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span>DNI: {tenant.document}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!tenant && unit.status === "vacant" && (
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center">
              <Building2 className="mx-auto h-8 w-8 text-blue-600 mb-2" />
              <p className="text-sm text-blue-800 dark:text-blue-200">Esta unidad está disponible para alquiler</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
