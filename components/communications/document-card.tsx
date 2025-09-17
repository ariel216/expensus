import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, Eye, FileText, Lock, Users } from "lucide-react"

interface DocumentCardProps {
  document: {
    id: string
    name: string
    type: string
    category: string
    uploadDate: string
    size: string
    format: string
    description: string
    url: string
    access: string
  }
}

export function DocumentCard({ document }: DocumentCardProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "legal":
        return "default"
      case "finance":
        return "secondary"
      case "services":
        return "outline"
      default:
        return "outline"
    }
  }

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "legal":
        return "Legal"
      case "finance":
        return "Financiero"
      case "services":
        return "Servicios"
      default:
        return "General"
    }
  }

  const getAccessIcon = (access: string) => {
    switch (access) {
      case "all":
        return <Users className="h-4 w-4" />
      case "owners":
        return <Users className="h-4 w-4" />
      case "admin":
        return <Lock className="h-4 w-4" />
      default:
        return <Users className="h-4 w-4" />
    }
  }

  const getAccessLabel = (access: string) => {
    switch (access) {
      case "all":
        return "Público"
      case "owners":
        return "Propietarios"
      case "admin":
        return "Administración"
      default:
        return "Restringido"
    }
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <FileText className="h-5 w-5 text-primary" />
            <div>
              <CardTitle className="text-lg">{document.name}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">{document.description}</p>
            </div>
          </div>
          <Badge variant={getCategoryColor(document.category)}>{getCategoryLabel(document.category)}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Formato:</span>
            <div className="font-medium">{document.format}</div>
          </div>
          <div>
            <span className="text-muted-foreground">Tamaño:</span>
            <div className="font-medium">{document.size}</div>
          </div>
          <div>
            <span className="text-muted-foreground">Fecha:</span>
            <div className="font-medium">{new Date(document.uploadDate).toLocaleDateString("es-ES")}</div>
          </div>
          <div>
            <span className="text-muted-foreground">Acceso:</span>
            <div className="flex items-center gap-1 font-medium">
              {getAccessIcon(document.access)}
              <span>{getAccessLabel(document.access)}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          <Button variant="outline" size="sm">
            <Eye className="h-4 w-4 mr-2" />
            Ver
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Descargar
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
