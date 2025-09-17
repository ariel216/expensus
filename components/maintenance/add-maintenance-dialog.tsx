"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Unit, Person, MaintenanceRequest } from "@/lib/types"

interface AddMaintenanceDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  units: Unit[]
  people: Person[]
  onAddRequest: (request: Omit<MaintenanceRequest, "id" | "createdAt" | "updatedAt">) => void
}

export function AddMaintenanceDialog({ open, onOpenChange, units, people, onAddRequest }: AddMaintenanceDialogProps) {
  const [formData, setFormData] = useState({
    unitId: "",
    requestedBy: "",
    title: "",
    description: "",
    category: "",
    priority: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (
      !formData.unitId ||
      !formData.requestedBy ||
      !formData.title ||
      !formData.description ||
      !formData.category ||
      !formData.priority
    ) {
      return
    }

    const newRequest: Omit<MaintenanceRequest, "id" | "createdAt" | "updatedAt"> = {
      unitId: formData.unitId,
      requestedBy: formData.requestedBy,
      title: formData.title,
      description: formData.description,
      category: formData.category as "plumbing" | "electrical" | "cleaning" | "security" | "elevator" | "other",
      priority: formData.priority as "low" | "medium" | "high" | "urgent",
      status: "pending",
      assignedTo: null,
      estimatedCost: null,
      actualCost: null,
      completedAt: null,
    }

    onAddRequest(newRequest)

    // Reset form
    setFormData({
      unitId: "",
      requestedBy: "",
      title: "",
      description: "",
      category: "",
      priority: "",
    })

    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Nueva Solicitud de Mantenimiento</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="unit">Unidad</Label>
            <Select
              value={formData.unitId}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, unitId: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar unidad" />
              </SelectTrigger>
              <SelectContent>
                {units.map((unit) => (
                  <SelectItem key={unit.id} value={unit.id}>
                    {unit.number} - Piso {unit.floor}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="requestedBy">Solicitado por</Label>
            <Select
              value={formData.requestedBy}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, requestedBy: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar persona" />
              </SelectTrigger>
              <SelectContent>
                {people.map((person) => (
                  <SelectItem key={person.id} value={person.id}>
                    {person.name} - {person.email}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Título</Label>
            <Input
              id="title"
              placeholder="Título de la solicitud..."
              value={formData.title}
              onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción</Label>
            <Textarea
              id="description"
              placeholder="Descripción detallada del problema..."
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Categoría</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="plumbing">Plomería</SelectItem>
                <SelectItem value="electrical">Eléctrico</SelectItem>
                <SelectItem value="cleaning">Limpieza</SelectItem>
                <SelectItem value="security">Seguridad</SelectItem>
                <SelectItem value="elevator">Ascensor</SelectItem>
                <SelectItem value="other">Otro</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="priority">Prioridad</Label>
            <Select
              value={formData.priority}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, priority: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar prioridad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Baja</SelectItem>
                <SelectItem value="medium">Media</SelectItem>
                <SelectItem value="high">Alta</SelectItem>
                <SelectItem value="urgent">Urgente</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">Crear Solicitud</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
