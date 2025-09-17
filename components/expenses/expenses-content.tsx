"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Receipt, DollarSign, AlertTriangle, CheckCircle, Search, Plus } from "lucide-react"
import { BuildingService } from "@/services/building-service"
import type { Expense, Unit, Person } from "@/lib/types"
import { ExpenseCard } from "./expense-card"
import { PaymentDialog } from "./payment-dialog"
import { AddExpenseDialog } from "./add-expense-dialog"

export function ExpensesContent() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [units, setUnits] = useState<Unit[]>([])
  const [people, setPeople] = useState<Person[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null)
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false)
  const [addExpenseDialogOpen, setAddExpenseDialogOpen] = useState(false)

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
        console.error("Error loading expenses data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const filteredExpenses = expenses.filter((expense) => {
    const unit = units.find((u) => u.id === expense.unitId)
    const matchesSearch =
      unit?.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || expense.status === statusFilter
    const matchesType = typeFilter === "all" || expense.type === typeFilter
    return matchesSearch && matchesStatus && matchesType
  })

  const getUnitById = (id: string) => units.find((unit) => unit.id === id)
  const getPersonById = (id: string) => people.find((person) => person.id === id)

  const handleRegisterPayment = (expense: Expense) => {
    setSelectedExpense(expense)
    setPaymentDialogOpen(true)
  }

  const handleAddExpense = (newExpenseData: Omit<Expense, "id" | "createdAt">) => {
    const newExpense: Expense = {
      ...newExpenseData,
      id: `expense-${Date.now()}`,
      createdAt: new Date(),
    }
    setExpenses((prev) => [...prev, newExpense])
  }

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const paidExpenses = expenses.filter((expense) => expense.status === "paid")
  const pendingExpenses = expenses.filter((expense) => expense.status === "pending")
  const overdueExpenses = expenses.filter((expense) => expense.status === "overdue")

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
          <h2 className="text-3xl font-bold tracking-tight">Gestión de Expensas</h2>
          <p className="text-muted-foreground">Administra expensas comunes y extraordinarias</p>
        </div>
        <Button onClick={() => setAddExpenseDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Nueva Expensa
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expensas</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalExpenses.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{expenses.length} expensas generadas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pagadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{paidExpenses.length}</div>
            <p className="text-xs text-muted-foreground">
              ${paidExpenses.reduce((sum, exp) => sum + exp.amount, 0).toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
            <DollarSign className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{pendingExpenses.length}</div>
            <p className="text-xs text-muted-foreground">
              ${pendingExpenses.reduce((sum, exp) => sum + exp.amount, 0).toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vencidas</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overdueExpenses.length}</div>
            <p className="text-xs text-muted-foreground">
              ${overdueExpenses.reduce((sum, exp) => sum + exp.amount, 0).toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por unidad o descripción..."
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
            <SelectItem value="paid">Pagada</SelectItem>
            <SelectItem value="pending">Pendiente</SelectItem>
            <SelectItem value="overdue">Vencida</SelectItem>
          </SelectContent>
        </Select>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los tipos</SelectItem>
            <SelectItem value="common">Común</SelectItem>
            <SelectItem value="extraordinary">Extraordinaria</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Expenses List */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredExpenses.map((expense) => {
          const unit = getUnitById(expense.unitId)
          const owner = unit ? getPersonById(unit.ownerId) : undefined
          return (
            <ExpenseCard
              key={expense.id}
              expense={expense}
              unit={unit}
              owner={owner}
              onRegisterPayment={() => handleRegisterPayment(expense)}
            />
          )
        })}
      </div>

      {filteredExpenses.length === 0 && (
        <div className="text-center py-12">
          <Receipt className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold">No se encontraron expensas</h3>
          <p className="text-muted-foreground">Intenta ajustar los filtros o términos de búsqueda.</p>
        </div>
      )}

      {/* Payment Dialog */}
      {selectedExpense && (
        <PaymentDialog
          expense={selectedExpense}
          unit={getUnitById(selectedExpense.unitId)}
          open={paymentDialogOpen}
          onOpenChange={setPaymentDialogOpen}
          onPaymentRegistered={() => {
            // Refresh expenses data
            setPaymentDialogOpen(false)
            // In a real app, you would refresh the data here
          }}
        />
      )}

      {/* AddExpenseDialog */}
      <AddExpenseDialog
        open={addExpenseDialogOpen}
        onOpenChange={setAddExpenseDialogOpen}
        units={units}
        onAddExpense={handleAddExpense}
      />
    </div>
  )
}
