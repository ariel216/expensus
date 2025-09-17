"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Wrench, AlertTriangle, Clock, CheckCircle, Search, Plus } from "lucide-react"
import { BuildingService } from "@/services/building-service"
import type { MaintenanceRequest, Unit, Person, Provider } from "@/lib/types"
import { MaintenanceCard } from "./maintenance-card"
import { MaintenanceDialog } from "./maintenance-dialog"
import { AddMaintenanceDialog } from "./add-maintenance-dialog"

export function MaintenanceContent() {
  const [maintenanceRequests, setMaintenanceRequests] = useState<MaintenanceRequest[]>([])
  const [units, setUnits] = useState<Unit[]>([])
  const [people, setPeople] = useState<Person[]>([])
  const [providers, setProviders] = useState<Provider[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [selectedRequest, setSelectedRequest] = useState<MaintenanceRequest | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [addMaintenanceDialogOpen, setAddMaintenanceDialogOpen] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [maintenanceData, unitsData, peopleData, providersData] = await Promise.all([
          BuildingService.getMaintenanceRequests(),
          BuildingService.getUnits(),
          BuildingService.getPeople(),
          BuildingService.getProviders(),
        ])
        setMaintenanceRequests(maintenanceData)
        setUnits(unitsData)
        setPeople(peopleData)
        setProviders(providersData)
      } catch (error) {
        console.error("Error loading maintenance data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const filteredRequests = maintenanceRequests.filter((request) => {
    const unit = units.find((u) => u.id === request.unitId)
    const matchesSearch =
      request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (unit && unit.number.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesStatus = statusFilter === "all" || request.status === statusFilter
    const matchesPriority = priorityFilter === "all" || request.priority === priorityFilter
    const matchesCategory = categoryFilter === "all" || request.category === categoryFilter
    return matchesSearch && matchesStatus && matchesPriority && matchesCategory
  })

  const getUnitById = (id: string) => units.find((unit) => unit.id === id)
  const getPersonById = (id: string) => people.find((person) => person.id === id)
  const getProviderById = (id: string) => providers.find((provider) => provider.id === id)

  const handleViewRequest = (request: MaintenanceRequest) => {
    setSelectedRequest(request)
    setDialogOpen(true)
  }

  const handleAddRequest = (newRequestData: Omit<MaintenanceRequest, "id" | "createdAt" | "updatedAt">) => {
    const newRequest: MaintenanceRequest = {
      ...newRequestData,
      id: `maintenance-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setMaintenanceRequests((prev) => [...prev, newRequest])
  }

  const pendingRequests = maintenanceRequests.filter((req) => req.status === "pending")
  const inProgressRequests = maintenanceRequests.filter((req) => req.status === "in-progress")
  const completedRequests = maintenanceRequests.filter((req) => req.status === "completed")
  const urgentRequests = maintenanceRequests.filter((req) => req.priority === "urgent")

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-8 w-48 bg-muted animate-pulse rounded mb-2" />
            <div className="h-4 w-64 bg-muted animate-pulse rounded" />
          </div>
          <div className="h-10 w-32 bg-muted animate-pulse rounded" />
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <div className="h-6 w-20 bg-muted animate-pulse rounded" />
                <div className="h-8 w-16 bg-muted animate-pulse rounded" />
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Gestión de Mantenimiento</h2>
          <p className="text-muted-foreground">Administra solicitudes de reparación y mantenimiento</p>
        </div>
        <Button onClick={() => setAddMaintenanceDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Nueva Solicitud
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
            <Clock className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{pendingRequests.length}</div>
            <p className="text-xs text-muted-foreground">Esperando asignación</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">En Progreso</CardTitle>
            <Wrench className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{inProgressRequests.length}</div>
            <p className="text-xs text-muted-foreground">Siendo atendidas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{completedRequests.length}</div>
            <p className="text-xs text-muted-foreground">Trabajos finalizados</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Urgentes</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{urgentRequests.length}</div>
            <p className="text-xs text-muted-foreground">Requieren atención inmediata</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por título, descripción o unidad..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-40">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="pending">Pendiente</SelectItem>
            <SelectItem value="in-progress">En Progreso</SelectItem>
            <SelectItem value="completed">Completada</SelectItem>
            <SelectItem value="cancelled">Cancelada</SelectItem>
          </SelectContent>
        </Select>
        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
          <SelectTrigger className="w-full md:w-40">
            <SelectValue placeholder="Prioridad" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="low">Baja</SelectItem>
            <SelectItem value="medium">Media</SelectItem>
            <SelectItem value="high">Alta</SelectItem>
            <SelectItem value="urgent">Urgente</SelectItem>
          </SelectContent>
        </Select>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full md:w-40">
            <SelectValue placeholder="Categoría" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="plumbing">Plomería</SelectItem>
            <SelectItem value="electrical">Eléctrico</SelectItem>
            <SelectItem value="cleaning">Limpieza</SelectItem>
            <SelectItem value="security">Seguridad</SelectItem>
            <SelectItem value="elevator">Ascensor</SelectItem>
            <SelectItem value="other">Otro</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Maintenance Requests Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredRequests.map((request) => {
          const unit = getUnitById(request.unitId)
          const requestedBy = getPersonById(request.requestedBy)
          const assignedProvider = request.assignedTo ? getProviderById(request.assignedTo) : undefined

          return (
            <MaintenanceCard
              key={request.id}
              request={request}
              unit={unit}
              requestedBy={requestedBy}
              assignedProvider={assignedProvider}
              onView={() => handleViewRequest(request)}
            />
          )
        })}
      </div>

      {filteredRequests.length === 0 && (
        <div className="text-center py-12">
          <Wrench className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold">No se encontraron solicitudes</h3>
          <p className="text-muted-foreground">Intenta ajustar los filtros o términos de búsqueda.</p>
        </div>
      )}

      {/* Maintenance Details Dialog */}
      {selectedRequest && (
        <MaintenanceDialog
          request={selectedRequest}
          unit={getUnitById(selectedRequest.unitId)}
          requestedBy={getPersonById(selectedRequest.requestedBy)}
          assignedProvider={selectedRequest.assignedTo ? getProviderById(selectedRequest.assignedTo) : undefined}
          open={dialogOpen}
          onOpenChange={setDialogOpen}
        />
      )}

      {/* Add Maintenance Dialog */}
      <AddMaintenanceDialog
        open={addMaintenanceDialogOpen}
        onOpenChange={setAddMaintenanceDialogOpen}
        units={units}
        people={people}
        onAddRequest={handleAddRequest}
      />
    </div>
  )
}
