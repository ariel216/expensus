"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

interface CollectionRateChartProps {
  paid: number
  pending: number
  overdue: number
}

export function CollectionRateChart({ paid, pending, overdue }: CollectionRateChartProps) {
  const data = [
    {
      name: "Pagadas",
      value: paid,
      fill: "hsl(var(--chart-1))",
    },
    {
      name: "Pendientes",
      value: pending,
      fill: "hsl(var(--chart-2))",
    },
    {
      name: "Vencidas",
      value: overdue,
      fill: "hsl(var(--chart-5))",
    },
  ]

  const chartConfig = {
    value: {
      label: "Cantidad",
    },
    pagadas: {
      label: "Pagadas",
      color: "hsl(var(--chart-1))",
    },
    pendientes: {
      label: "Pendientes",
      color: "hsl(var(--chart-2))",
    },
    vencidas: {
      label: "Vencidas",
      color: "hsl(var(--chart-5))",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Estado de Cobranza</CardTitle>
        <CardDescription>Distribución del estado de las expensas</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
        <div className="flex justify-center gap-4 mt-4">
          {data.map((entry, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.fill }} />
              <span className="text-sm text-muted-foreground">
                {entry.name}: {entry.value}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
