import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, Users, FileText, Vote } from "lucide-react"

interface AssemblyCardProps {
  assembly: {
    id: string
    title: string
    type: string
    date: string
    location: string
    status: string
    description: string
    agenda: Array<{
      id: string
      order: number
      title: string
      description: string
      type: string
    }>
    attendees: Array<{
      unitId: string
      ownerId: string
      status: string
      proxy: string | null
    }>
    decisions: Array<{
      agendaItemId: string
      title: string
      description: string
      votesFor: number
      votesAgainst: number
      abstentions: number
      result: string
      amount?: number
    }>
  }
}

export function AssemblyCard({ assembly }: AssemblyCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "default"
      case "completed":
        return "secondary"
      case "cancelled":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "scheduled":
        return "Programada"
      case "completed":
        return "Completada"
      case "cancelled":
        return "Cancelada"
      default:
        return "Desconocido"
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "ordinary":
        return "Ordinaria"
      case "extraordinary":
        return "Extraordinaria"
      default:
        return "General"
    }
  }

  const confirmedAttendees =
    assembly.attendees?.filter((a) => a.status === "confirmed" || a.status === "attended").length || 0
  const totalAttendees = assembly.attendees?.length || 0

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="outline">{getTypeLabel(assembly.type)}</Badge>
              <Badge variant={getStatusColor(assembly.status)}>{getStatusLabel(assembly.status)}</Badge>
            </div>
            <CardTitle className="text-lg">{assembly.title}</CardTitle>
            <p className="text-sm text-muted-foreground">{assembly.description}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{new Date(assembly.date).toLocaleDateString("es-ES")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>{new Date(assembly.date).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{assembly.location}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <FileText className="h-4 w-4" />
              <span>{assembly.agenda?.length || 0} puntos</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>
                {confirmedAttendees}/{totalAttendees} confirmados
              </span>
            </div>
            {assembly.decisions && assembly.decisions.length > 0 && (
              <div className="flex items-center gap-1">
                <Vote className="h-4 w-4" />
                <span>{assembly.decisions.length} decisiones</span>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              Ver Agenda
            </Button>
            <Button variant="outline" size="sm">
              Ver Detalles
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
