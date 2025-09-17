"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AssemblyCard } from "./assembly-card"
import { buildingService } from "@/services/building-service"
import { Calendar, CheckCircle, Clock, Users } from "lucide-react"

export function AssembliesContent() {
  const [assemblies, setAssemblies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const assembliesData = await buildingService.getAssemblies()
        setAssemblies(assembliesData)
      } catch (error) {
        console.error("Error loading assemblies data:", error)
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
    totalAssemblies: assemblies.length,
    scheduledAssemblies: assemblies.filter((a) => a.status === "scheduled").length,
    completedAssemblies: assemblies.filter((a) => a.status === "completed").length,
    averageAttendance:
      assemblies.length > 0
        ? Math.round(
            assemblies.reduce(
              (sum, a) =>
                sum +
                (a.attendees?.filter((att) => att.status === "attended" || att.status === "confirmed").length || 0),
              0,
            ) / assemblies.length,
          )
        : 0,
  }

  return (
    <main className="flex-1 p-6 space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Asambleas</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalAssemblies}</div>
            <p className="text-xs text-muted-foreground">Todas las asambleas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Programadas</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.scheduledAssemblies}</div>
            <p className="text-xs text-muted-foreground">Próximas asambleas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.completedAssemblies}</div>
            <p className="text-xs text-muted-foreground">Asambleas realizadas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Asistencia Promedio</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.averageAttendance}</div>
            <p className="text-xs text-muted-foreground">Propietarios por asamblea</p>
          </CardContent>
        </Card>
      </div>

      {/* Assemblies List */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Asambleas</h2>
        <div className="grid gap-4">
          {assemblies.map((assembly) => (
            <AssemblyCard key={assembly.id} assembly={assembly} />
          ))}
        </div>
      </div>
    </main>
  )
}
