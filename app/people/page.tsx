"use client"

import { useState, useEffect } from "react"
import { PeopleHeader } from "@/components/people/people-header"
import { PeopleContent } from "@/components/people/people-content"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { buildingService } from "@/services/building-service"
import type { Person } from "@/lib/types"

export default function PeoplePage() {
  const [people, setPeople] = useState<Person[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPeople = async () => {
      try {
        const data = await buildingService.getPeople()
        setPeople(data)
      } catch (error) {
        console.error("Error loading people:", error)
      } finally {
        setLoading(false)
      }
    }

    loadPeople()
  }, [])

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <PeopleHeader />
      <PeopleContent people={people} />
    </div>
  )
}
