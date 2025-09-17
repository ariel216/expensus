"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts"
import type { Expense } from "@/lib/types"

interface ExpensesByCategoryChartProps {
  maintenanceCosts: number
  providerCosts: number
  expenses: Expense[]
}

export function ExpensesByCategoryChart({ maintenanceCosts, providerCosts, expenses }: ExpensesByCategoryChartProps) {
  const commonExpenses = expenses.filter((exp) => exp.type === "common").reduce((sum, exp) => sum + exp.amount, 0)
  const extraordinaryExpenses = expenses
    .filter((exp) => exp.type === "extraordinary")
    .reduce((sum, exp) => sum + exp.amount, 0)

  const data = [
    {
      category: "Expensas Comunes",
      amount: commonExpenses,
      fill: "hsl(var(--chart-1))",
    },
    {
      category: "Extraordinarias",
      amount: extraordinaryExpenses,
      fill: "hsl(var(--chart-2))",
    },
    {
      category: "Proveedores",
      amount: providerCosts,
      fill: "hsl(var(--chart-3))",
    },
    {
      category: "Mantenimiento",
      amount: maintenanceCosts,
      fill: "hsl(var(--chart-4))",
    },
  ]

  const chartConfig = {
    amount: {
      label: "Monto",
    },
    comunes: {
      label: "Expensas Comunes",
      color: "hsl(var(--chart-1))",
    },
    extraordinarias: {
      label: "Extraordinarias",
      color: "hsl(var(--chart-2))",
    },
    proveedores: {
      label: "Proveedores",
      color: "hsl(var(--chart-3))",
    },
    mantenimiento: {
      label: "Mantenimiento",
      color: "hsl(var(--chart-4))",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Gastos por Categoría</CardTitle>
        <CardDescription>Distribución de gastos por tipo</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data} layout="horizontal">
              <XAxis type="number" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
              <YAxis dataKey="category" type="category" width={100} />
              <ChartTooltip
                content={<ChartTooltipContent formatter={(value) => [`$${Number(value).toLocaleString()}`, "Monto"]} />}
              />
              <Bar dataKey="amount" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
