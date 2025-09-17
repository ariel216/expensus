"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3, TrendingUp, DollarSign, FileText, Download, Calendar } from "lucide-react"
import { BuildingService } from "@/services/building-service"
import type { Expense, Unit, Provider, MaintenanceRequest } from "@/lib/types"
import { IncomeExpenseChart } from "./income-expense-chart"
import { CollectionRateChart } from "./collection-rate-chart"
import { ExpensesByCategoryChart } from "./expenses-by-category-chart"
import { MonthlyTrendsChart } from "./monthly-trends-chart"

export function ReportsContent() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [units, setUnits] = useState<Unit[]>([])
  const [providers, setProviders] = useState<Provider[]>([])
  const [maintenance, setMaintenance] = useState<MaintenanceRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPeriod, setSelectedPeriod] = useState("2024")

  useEffect(() => {
    const loadData = async () => {
      try {
        const [expensesData, unitsData, providersData, maintenanceData] = await Promise.all([
          BuildingService.getExpenses(),
          BuildingService.getUnits(),
          BuildingService.getProviders(),
          BuildingService.getMaintenanceRequests(),
        ])
        setExpenses(expensesData)
        setUnits(unitsData)
        setProviders(providersData)
        setMaintenance(maintenanceData)
      } catch (error) {
        console.error("Error loading reports data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  // Calculate financial metrics
  const totalIncome = expenses.filter((exp) => exp.status === "paid").reduce((sum, exp) => sum + exp.amount, 0)
  const totalPending = expenses.filter((exp) => exp.status === "pending").reduce((sum, exp) => sum + exp.amount, 0)
  const totalOverdue = expenses.filter((exp) => exp.status === "overdue").reduce((sum, exp) => sum + exp.amount, 0)
  const collectionRate =
    expenses.length > 0 ? (expenses.filter((exp) => exp.status === "paid").length / expenses.length) * 100 : 0
  const maintenanceCosts = maintenance.filter((req) => req.cost).reduce((sum, req) => sum + (req.cost || 0), 0)
  const providerCosts = providers
    .filter((prov) => prov.monthlyAmount && prov.status === "active")
    .reduce((sum, prov) => sum + (prov.monthlyAmount || 0), 0)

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
          <h2 className="text-3xl font-bold tracking-tight">Reportes Financieros</h2>
          <p className="text-muted-foreground">Análisis detallado de ingresos, gastos y tendencias</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${totalIncome.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Expensas cobradas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendiente de Cobro</CardTitle>
            <Calendar className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">${totalPending.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Por cobrar</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Deuda Vencida</CardTitle>
            <TrendingUp className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">${totalOverdue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Requiere seguimiento</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasa de Cobranza</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{collectionRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">Eficiencia de cobro</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <IncomeExpenseChart income={totalIncome} expenses={maintenanceCosts + providerCosts} period={selectedPeriod} />
        <CollectionRateChart
          paid={expenses.filter((exp) => exp.status === "paid").length}
          pending={expenses.filter((exp) => exp.status === "pending").length}
          overdue={expenses.filter((exp) => exp.status === "overdue").length}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <ExpensesByCategoryChart
          maintenanceCosts={maintenanceCosts}
          providerCosts={providerCosts}
          expenses={expenses}
        />
        <MonthlyTrendsChart expenses={expenses} period={selectedPeriod} />
      </div>

      {/* Summary Tables */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Resumen de Gastos
            </CardTitle>
            <CardDescription>Desglose de gastos por categoría</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Proveedores de Servicios</span>
                <span className="text-sm font-bold">${providerCosts.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Mantenimiento y Reparaciones</span>
                <span className="text-sm font-bold">${maintenanceCosts.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between border-t pt-2">
                <span className="text-sm font-medium">Total Gastos</span>
                <span className="text-sm font-bold">${(providerCosts + maintenanceCosts).toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between border-t pt-2">
                <span className="text-sm font-medium text-green-600">Balance Neto</span>
                <span className="text-sm font-bold text-green-600">
                  ${(totalIncome - providerCosts - maintenanceCosts).toLocaleString()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Indicadores Clave
            </CardTitle>
            <CardDescription>Métricas de rendimiento financiero</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Ingreso Promedio por Unidad</span>
                <span className="text-sm font-bold">
                  ${units.length > 0 ? Math.round(totalIncome / units.length).toLocaleString() : "0"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Gasto Promedio por Unidad</span>
                <span className="text-sm font-bold">
                  $
                  {units.length > 0
                    ? Math.round((providerCosts + maintenanceCosts) / units.length).toLocaleString()
                    : "0"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Unidades con Deuda</span>
                <span className="text-sm font-bold">
                  {expenses.filter((exp) => exp.status === "overdue" || exp.status === "pending").length}
                </span>
              </div>
              <div className="flex items-center justify-between border-t pt-2">
                <span className="text-sm font-medium">Eficiencia Operativa</span>
                <span className="text-sm font-bold">
                  {totalIncome > 0
                    ? (((totalIncome - providerCosts - maintenanceCosts) / totalIncome) * 100).toFixed(1)
                    : "0"}
                  %
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
