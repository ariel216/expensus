"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Users, AlertTriangle, DollarSign, Wrench, Receipt } from "lucide-react"
import { BuildingService } from "@/services/building-service"

interface DashboardStats {
  totalUnits: number
  occupiedUnits: number
  vacantUnits: number
  pendingExpenses: number
  overdueExpenses: number
  pendingMaintenance: number
  totalMonthlyIncome: number
}

export function DashboardContent() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadStats = async () => {
      try {
        const dashboardStats = await BuildingService.getDashboardStats()
        setStats(dashboardStats as DashboardStats)
      } catch (error) {
        console.error("Error loading dashboard stats:", error)
      } finally {
        setLoading(false)
      }
    }

    loadStats()
  }, [])

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="h-4 w-20 bg-muted animate-pulse rounded" />
              <div className="h-4 w-4 bg-muted animate-pulse rounded" />
            </CardHeader>
            <CardContent>
              <div className="h-8 w-16 bg-muted animate-pulse rounded mb-1" />
              <div className="h-3 w-24 bg-muted animate-pulse rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (!stats) {
    return <div>Error al cargar las estadísticas</div>
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">Resumen general del estado del edificio</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Unidades</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUnits}</div>
            <p className="text-xs text-muted-foreground">
              {stats.occupiedUnits} ocupadas, {stats.vacantUnits} vacantes
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ocupación</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round((stats.occupiedUnits / stats.totalUnits) * 100)}%</div>
            <p className="text-xs text-muted-foreground">
              {stats.occupiedUnits} de {stats.totalUnits} unidades
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ingresos Mensuales</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalMonthlyIncome.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Enero 2024</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mantenimiento</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingMaintenance}</div>
            <p className="text-xs text-muted-foreground">Solicitudes pendientes</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5" />
              Estado de Expensas
            </CardTitle>
            <CardDescription>Resumen de pagos y deudas pendientes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Expensas Pendientes</span>
              <Badge variant="secondary">{stats.pendingExpenses}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Expensas Vencidas</span>
              <Badge variant="destructive">{stats.overdueExpenses}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Tasa de Cobranza</span>
              <Badge variant="default">
                {Math.round(
                  ((stats.totalUnits - stats.pendingExpenses - stats.overdueExpenses) / stats.totalUnits) * 100,
                )}
                %
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Alertas y Notificaciones
            </CardTitle>
            <CardDescription>Elementos que requieren atención</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {stats.overdueExpenses > 0 && (
              <div className="flex items-center gap-2 p-3 bg-destructive/10 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-destructive" />
                <span className="text-sm">{stats.overdueExpenses} expensas vencidas requieren seguimiento</span>
              </div>
            )}
            {stats.pendingMaintenance > 0 && (
              <div className="flex items-center gap-2 p-3 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                <Wrench className="h-4 w-4 text-orange-600" />
                <span className="text-sm">{stats.pendingMaintenance} solicitudes de mantenimiento pendientes</span>
              </div>
            )}
            {stats.vacantUnits > 0 && (
              <div className="flex items-center gap-2 p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                <Building2 className="h-4 w-4 text-blue-600" />
                <span className="text-sm">{stats.vacantUnits} unidades disponibles para alquiler</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
