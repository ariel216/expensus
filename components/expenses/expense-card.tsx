"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Receipt, Building2, Calendar, DollarSign } from "lucide-react"
import type { Expense, Unit, Person } from "@/lib/types"

interface ExpenseCardProps {
  expense: Expense
  unit?: Unit
  owner?: Person
  onRegisterPayment: () => void
}

const statusColors = {
  paid: "default",
  pending: "secondary",
  overdue: "destructive",
} as const

const statusLabels = {
  paid: "Pagada",
  pending: "Pendiente",
  overdue: "Vencida",
}

const typeLabels = {
  common: "Común",
  extraordinary: "Extraordinaria",
}

export function ExpenseCard({ expense, unit, owner, onRegisterPayment }: ExpenseCardProps) {
  const isOverdue = expense.status === "overdue"
  const isPending = expense.status === "pending"

  return (
    <Card className={`hover:shadow-md transition-shadow ${isOverdue ? "border-red-200" : ""}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Receipt className="h-5 w-5" />
            {unit ? `Unidad ${unit.number}` : "Unidad N/A"}
          </CardTitle>
          <Badge variant={statusColors[expense.status]}>{statusLabels[expense.status]}</Badge>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>{typeLabels[expense.type]}</span>
          <span>•</span>
          <span>
            {expense.month}/{expense.year}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Descripción:</p>
          <p className="font-medium text-sm">{expense.description}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="text-lg font-bold">${expense.amount.toLocaleString()}</span>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Vencimiento:</span>
            <span className={isOverdue ? "text-red-600 font-medium" : ""}>{expense.dueDate.toLocaleDateString()}</span>
          </div>
          {expense.paidDate && (
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-green-600" />
              <span className="text-muted-foreground">Pagado:</span>
              <span className="text-green-600">{expense.paidDate.toLocaleDateString()}</span>
            </div>
          )}
          {owner && (
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Propietario:</span>
              <span className="font-medium">{owner.name}</span>
            </div>
          )}
        </div>

        {(isPending || isOverdue) && (
          <div className="pt-2">
            <Button
              variant={isOverdue ? "destructive" : "default"}
              size="sm"
              onClick={onRegisterPayment}
              className="w-full"
            >
              <DollarSign className="mr-2 h-4 w-4" />
              Registrar Pago
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
