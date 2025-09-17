import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bell, Calendar, FileText, MessageSquare, Users } from "lucide-react"

interface CommunicationCardProps {
  communication: {
    id: string
    type: string
    title: string
    content: string
    author: string
    date: string
    priority: string
    recipients: string
    status: string
    attachments: string[]
  }
}

export function CommunicationCard({ communication }: CommunicationCardProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "announcement":
        return <Bell className="h-4 w-4" />
      case "notice":
        return <MessageSquare className="h-4 w-4" />
      case "emergency":
        return <Bell className="h-4 w-4 text-red-500" />
      case "meeting":
        return <Calendar className="h-4 w-4" />
      default:
        return <MessageSquare className="h-4 w-4" />
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "announcement":
        return "Anuncio"
      case "notice":
        return "Aviso"
      case "emergency":
        return "Emergencia"
      case "meeting":
        return "Reunión"
      default:
        return "Comunicación"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "default"
    }
  }

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case "high":
        return "Alta"
      case "medium":
        return "Media"
      case "low":
        return "Baja"
      default:
        return "Normal"
    }
  }

  const getRecipientsLabel = (recipients: string) => {
    switch (recipients) {
      case "all":
        return "Todos"
      case "owners":
        return "Propietarios"
      case "tenants":
        return "Inquilinos"
      default:
        return "Específicos"
    }
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              {getTypeIcon(communication.type)}
              <Badge variant="outline">{getTypeLabel(communication.type)}</Badge>
            </div>
            <Badge variant={getPriorityColor(communication.priority)}>{getPriorityLabel(communication.priority)}</Badge>
          </div>
          <div className="text-sm text-muted-foreground">
            {new Date(communication.date).toLocaleDateString("es-ES")}
          </div>
        </div>
        <CardTitle className="text-lg">{communication.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-3">{communication.content}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-xs">{communication.author.charAt(0)}</AvatarFallback>
              </Avatar>
              <span>{communication.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{getRecipientsLabel(communication.recipients)}</span>
            </div>
            {communication.attachments.length > 0 && (
              <div className="flex items-center gap-1">
                <FileText className="h-4 w-4" />
                <span>{communication.attachments.length} archivo(s)</span>
              </div>
            )}
          </div>
          <Button variant="outline" size="sm">
            Ver Detalles
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
