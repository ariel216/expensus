"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Building2, Users, Search, Plus, UserPlus } from "lucide-react"
import { BuildingService } from "@/services/building-service"
import type { Unit, Person } from "@/lib/types"
import { UnitCard } from "./unit-card"
import { UnitDialog } from "./unit-dialog"
import { AddUnitDialog } from "./add-unit-dialog"
import { ManagePeopleDialog } from "./manage-people-dialog"
import { LoadingSpinner } from "@/components/ui/loading-spinner"

export function UnitsContent() {
  const [units, setUnits] = useState<Unit[]>([])
  const [people, setPeople] = useState<Person[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [addUnitDialogOpen, setAddUnitDialogOpen] = useState(false)
  const [managePeopleDialogOpen, setManagePeopleDialogOpen] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [unitsData, peopleData] = await Promise.all([BuildingService.getUnits(), BuildingService.getPeople()])
        setUnits(unitsData)
        setPeople(peopleData)
      } catch (error) {
        console.error("Error loading units data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const filteredUnits = units.filter((unit) => {
    const matchesSearch =
      unit.number.toLowerCase().includes(searchTerm.toLowerCase()) || unit.floor.toString().includes(searchTerm)
    const matchesStatus = statusFilter === "all" || unit.status === statusFilter
    const matchesType = typeFilter === "all" || unit.type === typeFilter
    return matchesSearch && matchesStatus && matchesType
  })

  const getPersonById = (id: string) => people.find((person) => person.id === id)

  const handleViewUnit = (unit: Unit) => {
    setSelectedUnit(unit)
    setDialogOpen(true)
  }

  const handleAddUnit = (newUnitData: Omit<Unit, "id" | "createdAt">) => {
    const newUnit: Unit = {
      ...newUnitData,
      id: `unit-${Date.now()}`,
      createdAt: new Date(),
    }
    setUnits((prev) => [...prev, newUnit])
  }

  const handleAddPerson = (newPersonData: Omit<Person, "id">) => {
    const newPerson: Person = {
      ...newPersonData,
      id: `person-${Date.now()}`,
    }
    setPeople((prev) => [...prev, newPerson])
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Gestión de Unidades</h2>
          <p className="text-muted-foreground">Administra departamentos, oficinas y locales comerciales</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setManagePeopleDialogOpen(true)}>
            <UserPlus className="mr-2 h-4 w-4" />
            Propietarios e Inquilinos
          </Button>
          <Button onClick={() => setAddUnitDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Nueva Unidad
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Unidades</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{units.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ocupadas</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{units.filter((unit) => unit.status === "occupied").length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vacantes</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{units.filter((unit) => unit.status === "vacant").length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">En Mantenimiento</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{units.filter((unit) => unit.status === "maintenance").length}</div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por número de unidad o piso..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los estados</SelectItem>
            <SelectItem value="occupied">Ocupada</SelectItem>
            <SelectItem value="vacant">Vacante</SelectItem>
            <SelectItem value="maintenance">Mantenimiento</SelectItem>
          </SelectContent>
        </Select>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los tipos</SelectItem>
            <SelectItem value="apartment">Departamento</SelectItem>
            <SelectItem value="office">Oficina</SelectItem>
            <SelectItem value="commercial">Comercial</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredUnits.map((unit) => (
          <UnitCard
            key={unit.id}
            unit={unit}
            owner={getPersonById(unit.ownerId)}
            tenant={unit.tenantId ? getPersonById(unit.tenantId) : undefined}
            onView={() => handleViewUnit(unit)}
          />
        ))}
      </div>

      {filteredUnits.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold">No se encontraron unidades</h3>
          <p className="text-muted-foreground">Intenta ajustar los filtros o términos de búsqueda.</p>
        </div>
      )}

      {selectedUnit && (
        <UnitDialog
          unit={selectedUnit}
          owner={getPersonById(selectedUnit.ownerId)}
          tenant={selectedUnit.tenantId ? getPersonById(selectedUnit.tenantId) : undefined}
          open={dialogOpen}
          onOpenChange={setDialogOpen}
        />
      )}

      <AddUnitDialog open={addUnitDialogOpen} onOpenChange={setAddUnitDialogOpen} onAddUnit={handleAddUnit} />

      <ManagePeopleDialog
        open={managePeopleDialogOpen}
        onOpenChange={setManagePeopleDialogOpen}
        people={people}
        onAddPerson={handleAddPerson}
      />
    </div>
  )
}
