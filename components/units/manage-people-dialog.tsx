"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Plus, Mail, Phone, FileText } from "lucide-react"
import type { Person } from "@/lib/types"

interface ManagePeopleDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  people: Person[]
  onAddPerson: (person: Omit<Person, "id">) => void
}

export function ManagePeopleDialog({ open, onOpenChange, people, onAddPerson }: ManagePeopleDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    document: "",
    type: "owner" as "owner" | "tenant",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newPerson: Omit<Person, "id"> = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      document: formData.document,
      type: formData.type,
    }

    onAddPerson(newPerson)

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      document: "",
      type: "owner",
    })
  }

  const owners = people.filter((person) => person.type === "owner")
  const tenants = people.filter((person) => person.type === "tenant")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Gestión de Propietarios e Inquilinos
          </DialogTitle>
          <DialogDescription>Administra la información de propietarios e inquilinos del edificio</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="list" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="list">Lista de Personas</TabsTrigger>
            <TabsTrigger value="add">Agregar Persona</TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="space-y-4">
            <div className="grid gap-4">
              <div>
                <h3 className="text-lg font-semibold mb-3">Propietarios ({owners.length})</h3>
                <div className="grid gap-3">
                  {owners.map((owner) => (
                    <Card key={owner.id}>
                      <CardContent className="pt-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium">{owner.name}</h4>
                              <Badge variant="outline">Propietario</Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Mail className="h-3 w-3" />
                                {owner.email}
                              </div>
                              <div className="flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                {owner.phone}
                              </div>
                              <div className="flex items-center gap-1">
                                <FileText className="h-3 w-3" />
                                {owner.document}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Inquilinos ({tenants.length})</h3>
                <div className="grid gap-3">
                  {tenants.map((tenant) => (
                    <Card key={tenant.id}>
                      <CardContent className="pt-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium">{tenant.name}</h4>
                              <Badge variant="secondary">Inquilino</Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Mail className="h-3 w-3" />
                                {tenant.email}
                              </div>
                              <div className="flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                {tenant.phone}
                              </div>
                              <div className="flex items-center gap-1">
                                <FileText className="h-3 w-3" />
                                {tenant.document}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="add">
            <Card>
              <CardHeader>
                <CardTitle>Agregar Nueva Persona</CardTitle>
                <CardDescription>
                  Complete la información para registrar un nuevo propietario o inquilino
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nombre Completo *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="ej: Juan Pérez"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="ej: juan@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Teléfono *</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                        placeholder="ej: +54 11 1234-5678"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="document">Documento *</Label>
                      <Input
                        id="document"
                        value={formData.document}
                        onChange={(e) => setFormData((prev) => ({ ...prev, document: e.target.value }))}
                        placeholder="ej: 12.345.678"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Tipo de Persona *</Label>
                    <div className="flex gap-4">
                      <label className="flex items-center space-x-2">
                        <input
                          type="radio"
                          value="owner"
                          checked={formData.type === "owner"}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, type: e.target.value as "owner" | "tenant" }))
                          }
                        />
                        <span>Propietario</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input
                          type="radio"
                          value="tenant"
                          checked={formData.type === "tenant"}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, type: e.target.value as "owner" | "tenant" }))
                          }
                        />
                        <span>Inquilino</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3">
                    <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                      Cancelar
                    </Button>
                    <Button type="submit">
                      <Plus className="mr-2 h-4 w-4" />
                      Agregar Persona
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
