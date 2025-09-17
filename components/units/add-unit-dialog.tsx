"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Building2, Plus } from "lucide-react"
import type { Unit } from "@/lib/types"

interface AddUnitDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddUnit: (unit: Omit<Unit, "id" | "createdAt">) => void
}

export function AddUnitDialog({ open, onOpenChange, onAddUnit }: AddUnitDialogProps) {
  const [formData, setFormData] = useState({
    number: "",
    floor: "",
    type: "",
    status: "vacant",
    surface: "",
    coOwnershipCoefficient: "",
    ownerId: "",
    tenantId: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newUnit: Omit<Unit, "id" | "createdAt"> = {
      number: formData.number,
      floor: Number.parseInt(formData.floor),
      type: formData.type as Unit["type"],
      status: formData.status as Unit["status"],
      surface: Number.parseFloat(formData.surface),
      coOwnershipCoefficient: Number.parseFloat(formData.coOwnershipCoefficient) / 100,
      ownerId: formData.ownerId || "owner-1", // Default owner for demo
      tenantId: formData.tenantId || undefined,
    }

    onAddUnit(newUnit)
    onOpenChange(false)

    // Reset form
    setFormData({
      number: "",
      floor: "",
      type: "",
      status: "vacant",
      surface: "",
      coOwnershipCoefficient: "",
      ownerId: "",
      tenantId: "",
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Agregar Nueva Unidad
          </DialogTitle>
          <DialogDescription>Complete la información para registrar una nueva unidad en el edificio</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="number">Número de Unidad *</Label>
              <Input
                id="number"
                value={formData.number}
                onChange={(e) => setFormData((prev) => ({ ...prev, number: e.target.value }))}
                placeholder="ej: 4A, 101, Local 1"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="floor">Piso *</Label>
              <Input
                id="floor"
                type="number"
                value={formData.floor}
                onChange={(e) => setFormData((prev) => ({ ...prev, floor: e.target.value }))}
                placeholder="ej: 4"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Tipo de Unidad *</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, type: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="apartment">Departamento</SelectItem>
                  <SelectItem value="office">Oficina</SelectItem>
                  <SelectItem value="commercial">Comercial</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Estado Inicial</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, status: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vacant">Vacante</SelectItem>
                  <SelectItem value="occupied">Ocupada</SelectItem>
                  <SelectItem value="maintenance">Mantenimiento</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="surface">Superficie (m²) *</Label>
              <Input
                id="surface"
                type="number"
                step="0.01"
                value={formData.surface}
                onChange={(e) => setFormData((prev) => ({ ...prev, surface: e.target.value }))}
                placeholder="ej: 85.5"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="coefficient">Coeficiente de Copropiedad (%) *</Label>
              <Input
                id="coefficient"
                type="number"
                step="0.01"
                value={formData.coOwnershipCoefficient}
                onChange={(e) => setFormData((prev) => ({ ...prev, coOwnershipCoefficient: e.target.value }))}
                placeholder="ej: 2.5"
                required
              />
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">
              <Building2 className="mr-2 h-4 w-4" />
              Crear Unidad
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
