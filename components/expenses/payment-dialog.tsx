"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Receipt, DollarSign } from "lucide-react"
import type { Expense, Unit } from "@/lib/types"

interface PaymentDialogProps {
  expense: Expense
  unit?: Unit
  open: boolean
  onOpenChange: (open: boolean) => void
  onPaymentRegistered: () => void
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

export function PaymentDialog({ expense, unit, open, onOpenChange, onPaymentRegistered }: PaymentDialogProps) {
  const [amount, setAmount] = useState(expense.amount.toString())
  const [method, setMethod] = useState("")
  const [reference, setReference] = useState("")
  const [notes, setNotes] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Simulate payment registration
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log("Payment registered:", {
        expenseId: expense.id,
        amount: Number.parseFloat(amount),
        method,
        reference,
        notes,
        paidDate: new Date(),
      })

      onPaymentRegistered()
      onOpenChange(false)

      // Reset form
      setAmount(expense.amount.toString())
      setMethod("")
      setReference("")
      setNotes("")
    } catch (error) {
      console.error("Error registering payment:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Registrar Pago
          </DialogTitle>
          <DialogDescription>Registra el pago de la expensa seleccionada</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Expense Information */}
          <div className="bg-muted/50 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold flex items-center gap-2">
                <Receipt className="h-4 w-4" />
                Información de la Expensa
              </h3>
              <Badge variant={statusColors[expense.status]}>{statusLabels[expense.status]}</Badge>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Unidad:</span>
                <p className="font-medium">{unit ? `Unidad ${unit.number}` : "N/A"}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Monto:</span>
                <p className="font-medium">${expense.amount.toLocaleString()}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Período:</span>
                <p className="font-medium">
                  {expense.month}/{expense.year}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Vencimiento:</span>
                <p className="font-medium">{expense.dueDate.toLocaleDateString()}</p>
              </div>
            </div>
            <div>
              <span className="text-muted-foreground">Descripción:</span>
              <p className="font-medium">{expense.description}</p>
            </div>
          </div>

          {/* Payment Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Monto a Pagar</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="method">Método de Pago</Label>
                <Select value={method} onValueChange={setMethod} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar método" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Efectivo</SelectItem>
                    <SelectItem value="transfer">Transferencia</SelectItem>
                    <SelectItem value="card">Tarjeta</SelectItem>
                    <SelectItem value="check">Cheque</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reference">Referencia/Comprobante</Label>
              <Input
                id="reference"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="Número de transferencia, cheque, etc."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notas Adicionales</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Observaciones sobre el pago..."
                rows={3}
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
                Cancelar
              </Button>
              <Button type="submit" disabled={loading || !method} className="flex-1">
                {loading ? "Registrando..." : "Registrar Pago"}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
