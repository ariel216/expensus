"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Truck, User, Phone, Mail, Calendar, DollarSign, Edit, Eye } from "lucide-react"
import type { Provider } from "@/lib/types"

interface ProviderCardProps {
  provider: Provider
}

const statusColors = {
  active: "default",
  inactive: "secondary",
} as const

const statusLabels = {
  active: "Activo",
  inactive: "Inactivo",
}

export function ProviderCard({ provider }: ProviderCardProps) {
  const hasContract = provider.contractStart && provider.contractEnd
  const isContractActive = hasContract && provider.contractEnd && provider.contractEnd > new Date()

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Truck className="h-5 w-5" />
            {provider.name}
          </CardTitle>
          <Badge variant={statusColors[provider.status]}>{statusLabels[provider.status]}</Badge>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>{provider.service}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Contacto:</span>
            <span className="font-medium">{provider.contact}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{provider.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{provider.email}</span>
          </div>
        </div>

        {hasContract && (
          <div className="bg-muted/50 rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Contrato:</span>
              <Badge variant={isContractActive ? "default" : "secondary"} className="text-xs">
                {isContractActive ? "Vigente" : "Vencido"}
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Calendar className="h-3 w-3 text-muted-foreground" />
              <span>
                {provider.contractStart?.toLocaleDateString()} - {provider.contractEnd?.toLocaleDateString()}
              </span>
            </div>
            {provider.monthlyAmount && (
              <div className="flex items-center gap-2 text-xs">
                <DollarSign className="h-3 w-3 text-muted-foreground" />
                <span className="font-medium">${provider.monthlyAmount.toLocaleString()}/mes</span>
              </div>
            )}
          </div>
        )}

        {!hasContract && provider.monthlyAmount && (
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Tarifa:</span>
              <span className="font-medium">${provider.monthlyAmount.toLocaleString()}/mes</span>
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
            <Eye className="mr-2 h-4 w-4" />
            Ver
          </Button>
          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
            <Edit className="mr-2 h-4 w-4" />
            Editar
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
