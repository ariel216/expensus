"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from "recharts"
import type { Expense } from "@/lib/types"

interface MonthlyTrendsChartProps {
  expenses: Expense[]
  period: string
}

export function MonthlyTrendsChart({ expenses, period }: MonthlyTrendsChartProps) {
  // Generate monthly data
  const monthlyData = Array.from({ length: 12 }, (_, index) => {
    const month = (index + 1).toString().padStart(2, "0")
    const monthExpenses = expenses.filter((exp) => exp.month === month && exp.year === Number.parseInt(period))

    return {
      month: new Date(2024, index).toLocaleDateString("es", { month: "short" }),
      ingresos: monthExpenses.filter((exp) => exp.status === "paid").reduce((sum, exp) => sum + exp.amount, 0),
      pendientes: monthExpenses.filter((exp) => exp.status === "pending").reduce((sum, exp) => sum + exp.amount, 0),
    }
  })

  const chartConfig = {
    ingresos: {
      label: "Ingresos",
      color: "hsl(var(--chart-1))",
    },
    pendientes: {
      label: "Pendientes",
      color: "hsl(var(--chart-2))",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tendencias Mensuales</CardTitle>
        <CardDescription>Evolución de ingresos y pendientes por mes</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value, name) => [`$${Number(value).toLocaleString()}`, name as string]}
                  />
                }
              />
              <Line
                type="monotone"
                dataKey="ingresos"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--chart-1))" }}
              />
              <Line
                type="monotone"
                dataKey="pendientes"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--chart-2))" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
