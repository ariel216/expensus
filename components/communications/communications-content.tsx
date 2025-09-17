"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CommunicationCard } from "./communication-card"
import { DocumentCard } from "./document-card"
import { buildingService } from "@/services/building-service"
import { Bell, FileText, MessageSquare, Users } from "lucide-react"

export function CommunicationsContent() {
  const [communications, setCommunications] = useState([])
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [commsData, docsData] = await Promise.all([
          buildingService.getCommunications(),
          buildingService.getDocuments(),
        ])
        setCommunications(commsData)
        setDocuments(docsData)
      } catch (error) {
        console.error("Error loading communications data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return <div className="p-6">Cargando...</div>
  }

  const stats = {
    totalCommunications: communications.length,
    unreadCommunications: communications.filter((c) => c.status === "published").length,
    totalDocuments: documents.length,
    recentDocuments: documents.filter((d) => {
      const uploadDate = new Date(d.uploadDate)
      const thirtyDaysAgo = new Date()
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
      return uploadDate > thirtyDaysAgo
    }).length,
  }

  return (
    <main className="flex-1 p-6 space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Comunicaciones</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCommunications}</div>
            <p className="text-xs text-muted-foreground">Todas las comunicaciones</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sin Leer</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.unreadCommunications}</div>
            <p className="text-xs text-muted-foreground">Comunicaciones activas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Documentos</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalDocuments}</div>
            <p className="text-xs text-muted-foreground">Total de documentos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recientes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.recentDocuments}</div>
            <p className="text-xs text-muted-foreground">Últimos 30 días</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Communications and Documents */}
      <Tabs defaultValue="communications" className="space-y-6">
        <TabsList>
          <TabsTrigger value="communications">Comunicaciones</TabsTrigger>
          <TabsTrigger value="documents">Documentos</TabsTrigger>
        </TabsList>

        <TabsContent value="communications" className="space-y-4">
          <div className="grid gap-4">
            {communications.map((communication) => (
              <CommunicationCard key={communication.id} communication={communication} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <div className="grid gap-4">
            {documents.map((document) => (
              <DocumentCard key={document.id} document={document} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </main>
  )
}
