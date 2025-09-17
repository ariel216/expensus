"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts"

interface IncomeExpenseChartProps {
  income: number
  expenses: number
  period: string
}

export function IncomeExpenseChart({ income, expenses, period }: IncomeExpenseChartProps) {
  const data = [
    {
      category: "Ingresos",
      amount: income,
      fill: "hsl(var(--chart-1))",
    },
    {
      category: "Gastos",
      amount: expenses,
      fill: "hsl(var(--chart-2))",
    },
    {
      category: "Balance",
      amount: income - expenses,
      fill: income - expenses > 0 ? "hsl(var(--chart-1))" : "hsl(var(--chart-5))",
    },
  ]

  const chartConfig = {
    amount: {
      label: "Monto",
    },
    ingresos: {
      label: "Ingresos",
      color: "hsl(var(--chart-1))",
    },
    gastos: {
      label: "Gastos",
      color: "hsl(var(--chart-2))",
    },
    balance: {
      label: "Balance",
      color: "hsl(var(--chart-1))",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ingresos vs Gastos</CardTitle>
        <CardDescription>Comparación financiera del período {period}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <XAxis dataKey="category" />
              <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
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
