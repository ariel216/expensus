"use client"

import { useState, useEffect } from "react"
import { MeetingsHeader } from "@/components/meetings/meetings-header"
import { MeetingsContent } from "@/components/meetings/meetings-content"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { buildingService } from "@/services/building-service"
import type { Assembly } from "@/lib/types"

export default function MeetingsPage() {
  const [assemblies, setAssemblies] = useState<Assembly[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadAssemblies = async () => {
      try {
        const data = await buildingService.getAssemblies()
        setAssemblies(data)
      } catch (error) {
        console.error("Error loading assemblies:", error)
      } finally {
        setLoading(false)
      }
    }

    loadAssemblies()
  }, [])

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <MeetingsHeader />
      <MeetingsContent assemblies={assemblies} />
    </div>
  )
}
