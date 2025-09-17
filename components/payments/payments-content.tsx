"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CreditCard, DollarSign, TrendingUp, Calendar, Search } from "lucide-react"
import { BuildingService } from "@/services/building-service"
import type { Expense, Unit, Person } from "@/lib/types"

// Mock payment data based on paid expenses
interface Payment {
  id: string
  expenseId: string
  unitId: string
  amount: number
  method: "cash" | "transfer" | "card" | "check"
  reference?: string
  paidDate: Date
}

export function PaymentsContent() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [units, setUnits] = useState<Unit[]>([])
  const [people, setPeople] = useState<Person[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [methodFilter, setMethodFilter] = useState<string>("all")

  useEffect(() => {
    const loadData = async () => {
      try {
        const [expensesData, unitsData, peopleData] = await Promise.all([
          BuildingService.getExpenses(),
          BuildingService.getUnits(),
          BuildingService.getPeople(),
        ])
        setExpenses(expensesData)
        setUnits(unitsData)
        setPeople(peopleData)
      } catch (error) {
        console.error("Error loading payments data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  // Generate mock payments from paid expenses
  const payments: Payment[] = expenses
    .filter((expense) => expense.status === "paid" && expense.paidDate)
    .map((expense) => ({
      id: `payment-${expense.id}`,
      expenseId: expense.id,
      unitId: expense.unitId,
      amount: expense.amount,
      method: ["cash", "transfer", "card", "check"][Math.floor(Math.random() * 4)] as Payment["method"],
      reference: expense.type === "common" ? `TRF-${Math.random().toString(36).substr(2, 9)}` : undefined,
      paidDate: expense.paidDate!,
    }))

  const filteredPayments = payments.filter((payment) => {
    const unit = units.find((u) => u.id === payment.unitId)
    const expense = expenses.find((e) => e.id === payment.expenseId)
    const matchesSearch =
      unit?.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense?.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.reference?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesMethod = methodFilter === "all" || payment.method === methodFilter
    return matchesSearch && matchesMethod
  })

  const getUnitById = (id: string) => units.find((unit) => unit.id === id)
  const getExpenseById = (id: string) => expenses.find((expense) => expense.id === id)
  const getPersonById = (id: string) => people.find((person) => person.id === id)

  const totalPayments = payments.reduce((sum, payment) => sum + payment.amount, 0)
  const thisMonthPayments = payments.filter((payment) => payment.paidDate.getMonth() === new Date().getMonth()).length
  const avgPayment = payments.length > 0 ? totalPayments / payments.length : 0

  const methodLabels = {
    cash: "Efectivo",
    transfer: "Transferencia",
    card: "Tarjeta",
    check: "Cheque",
  }

  if (loading) {
    return (
      <div className="space-y-6">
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
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Pagos y Cobranzas</h2>
        <p className="text-muted-foreground">Historial de pagos recibidos y métodos de pago</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Cobrado</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalPayments.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{payments.length} pagos recibidos</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Este Mes</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{thisMonthPayments}</div>
            <p className="text-xs text-muted-foreground">Pagos recibidos</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Promedio</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${Math.round(avgPayment).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Por pago</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transferencias</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{payments.filter((p) => p.method === "transfer").length}</div>
            <p className="text-xs text-muted-foreground">Método más usado</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por unidad, descripción o referencia..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={methodFilter} onValueChange={setMethodFilter}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Método de pago" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los métodos</SelectItem>
            <SelectItem value="cash">Efectivo</SelectItem>
            <SelectItem value="transfer">Transferencia</SelectItem>
            <SelectItem value="card">Tarjeta</SelectItem>
            <SelectItem value="check">Cheque</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Payments Table */}
      <Card>
        <CardHeader>
          <CardTitle>Historial de Pagos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredPayments.map((payment) => {
              const unit = getUnitById(payment.unitId)
              const expense = getExpenseById(payment.expenseId)
              const owner = unit ? getPersonById(unit.ownerId) : undefined

              return (
                <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{unit ? `Unidad ${unit.number}` : "N/A"}</span>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className="text-sm text-muted-foreground">{owner?.name}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{expense?.description}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{payment.paidDate.toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{methodLabels[payment.method]}</span>
                      {payment.reference && (
                        <>
                          <span>•</span>
                          <span>{payment.reference}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-600">${payment.amount.toLocaleString()}</div>
                  </div>
                </div>
              )
            })}
          </div>

          {filteredPayments.length === 0 && (
            <div className="text-center py-12">
              <CreditCard className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">No se encontraron pagos</h3>
              <p className="text-muted-foreground">Intenta ajustar los filtros o términos de búsqueda.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
