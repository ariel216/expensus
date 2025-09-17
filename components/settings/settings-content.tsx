"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Building2, Bell, Users, FileText, Download, Upload, Shield } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function SettingsContent() {
  const { toast } = useToast()
  const [buildingInfo, setBuildingInfo] = useState({
    name: "Edificio Central",
    address: "Av. Corrientes 1234, CABA",
    floors: "15",
    units: "45",
    administrator: "Juan Pérez",
    phone: "+54 11 4567-8900",
    email: "admin@edificiocentral.com",
  })

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    maintenanceAlerts: true,
    paymentReminders: true,
    meetingNotifications: true,
  })

  const handleSave = (section: string) => {
    toast({
      title: "Configuración guardada",
      description: `Los cambios en ${section} se han guardado correctamente.`,
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Configuración</h1>
        <p className="text-muted-foreground">Gestiona la configuración del sistema y las preferencias del edificio.</p>
      </div>

      <Tabs defaultValue="building" className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="building">Edificio</TabsTrigger>
          <TabsTrigger value="notifications">Notificaciones</TabsTrigger>
          <TabsTrigger value="users">Usuarios</TabsTrigger>
          <TabsTrigger value="reports">Reportes</TabsTrigger>
          <TabsTrigger value="backup">Backup</TabsTrigger>
          <TabsTrigger value="security">Seguridad</TabsTrigger>
        </TabsList>

        <TabsContent value="building" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Información del Edificio
              </CardTitle>
              <CardDescription>Configura los datos básicos del edificio y la administración.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="building-name">Nombre del Edificio</Label>
                  <Input
                    id="building-name"
                    value={buildingInfo.name}
                    onChange={(e) => setBuildingInfo({ ...buildingInfo, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="building-address">Dirección</Label>
                  <Input
                    id="building-address"
                    value={buildingInfo.address}
                    onChange={(e) => setBuildingInfo({ ...buildingInfo, address: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="building-floors">Cantidad de Pisos</Label>
                  <Input
                    id="building-floors"
                    type="number"
                    value={buildingInfo.floors}
                    onChange={(e) => setBuildingInfo({ ...buildingInfo, floors: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="building-units">Cantidad de Unidades</Label>
                  <Input
                    id="building-units"
                    type="number"
                    value={buildingInfo.units}
                    onChange={(e) => setBuildingInfo({ ...buildingInfo, units: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="administrator">Administrador</Label>
                  <Input
                    id="administrator"
                    value={buildingInfo.administrator}
                    onChange={(e) => setBuildingInfo({ ...buildingInfo, administrator: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-phone">Teléfono</Label>
                  <Input
                    id="admin-phone"
                    value={buildingInfo.phone}
                    onChange={(e) => setBuildingInfo({ ...buildingInfo, phone: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-email">Email de Administración</Label>
                <Input
                  id="admin-email"
                  type="email"
                  value={buildingInfo.email}
                  onChange={(e) => setBuildingInfo({ ...buildingInfo, email: e.target.value })}
                />
              </div>
              <Button onClick={() => handleSave("información del edificio")}>Guardar Cambios</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Configuración de Notificaciones
              </CardTitle>
              <CardDescription>Configura cómo y cuándo recibir notificaciones del sistema.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notificaciones por Email</Label>
                    <p className="text-sm text-muted-foreground">
                      Recibir notificaciones importantes por correo electrónico
                    </p>
                  </div>
                  <Switch
                    checked={notifications.emailNotifications}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, emailNotifications: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notificaciones SMS</Label>
                    <p className="text-sm text-muted-foreground">Recibir alertas urgentes por mensaje de texto</p>
                  </div>
                  <Switch
                    checked={notifications.smsNotifications}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, smsNotifications: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notificaciones Push</Label>
                    <p className="text-sm text-muted-foreground">
                      Recibir notificaciones en tiempo real en el navegador
                    </p>
                  </div>
                  <Switch
                    checked={notifications.pushNotifications}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, pushNotifications: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Alertas de Mantenimiento</Label>
                    <p className="text-sm text-muted-foreground">
                      Notificar sobre solicitudes y trabajos de mantenimiento
                    </p>
                  </div>
                  <Switch
                    checked={notifications.maintenanceAlerts}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, maintenanceAlerts: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Recordatorios de Pago</Label>
                    <p className="text-sm text-muted-foreground">Recordar sobre expensas pendientes y vencimientos</p>
                  </div>
                  <Switch
                    checked={notifications.paymentReminders}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, paymentReminders: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notificaciones de Asambleas</Label>
                    <p className="text-sm text-muted-foreground">Avisar sobre convocatorias y reuniones programadas</p>
                  </div>
                  <Switch
                    checked={notifications.meetingNotifications}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, meetingNotifications: checked })}
                  />
                </div>
              </div>
              <Button onClick={() => handleSave("notificaciones")}>Guardar Preferencias</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Gestión de Usuarios
              </CardTitle>
              <CardDescription>Administra los permisos y roles de los usuarios del sistema.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Administrador Principal</h4>
                    <p className="text-sm text-muted-foreground">admin@edificiocentral.com</p>
                  </div>
                  <Badge variant="default">Administrador</Badge>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Portero</h4>
                    <p className="text-sm text-muted-foreground">portero@edificiocentral.com</p>
                  </div>
                  <Badge variant="secondary">Operador</Badge>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Contador</h4>
                    <p className="text-sm text-muted-foreground">contador@edificiocentral.com</p>
                  </div>
                  <Badge variant="outline">Consultor</Badge>
                </div>
              </div>
              <Button>Agregar Usuario</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Configuración de Reportes
              </CardTitle>
              <CardDescription>Configura la generación automática de reportes y informes.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Frecuencia de Reportes Financieros</Label>
                  <Select defaultValue="monthly">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weekly">Semanal</SelectItem>
                      <SelectItem value="monthly">Mensual</SelectItem>
                      <SelectItem value="quarterly">Trimestral</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Email para Envío de Reportes</Label>
                  <Input type="email" placeholder="reportes@edificiocentral.com" />
                </div>
                <div className="space-y-2">
                  <Label>Formato de Exportación</Label>
                  <Select defaultValue="pdf">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="excel">Excel</SelectItem>
                      <SelectItem value="csv">CSV</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={() => handleSave("reportes")}>Guardar Configuración</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="backup" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                Backup y Restauración
              </CardTitle>
              <CardDescription>Gestiona las copias de seguridad y restauración de datos.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Backup Automático</h4>
                  <p className="text-sm text-muted-foreground mb-4">Último backup: 15 de Enero, 2025 - 03:00 AM</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Descargar Backup
                    </Button>
                    <Button variant="outline" size="sm">
                      Crear Backup Manual
                    </Button>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Restaurar Datos</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Restaura el sistema desde una copia de seguridad anterior.
                  </p>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Subir Backup
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Configuración de Seguridad
              </CardTitle>
              <CardDescription>Configura las opciones de seguridad y acceso al sistema.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Autenticación de Dos Factores</Label>
                    <p className="text-sm text-muted-foreground">Requiere verificación adicional para iniciar sesión</p>
                  </div>
                  <Switch />
                </div>
                <div className="space-y-2">
                  <Label>Tiempo de Sesión (minutos)</Label>
                  <Input type="number" defaultValue="60" />
                </div>
                <div className="space-y-2">
                  <Label>Política de Contraseñas</Label>
                  <Select defaultValue="medium">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Básica</SelectItem>
                      <SelectItem value="medium">Media</SelectItem>
                      <SelectItem value="high">Alta</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Registro de Actividad</Label>
                    <p className="text-sm text-muted-foreground">Mantener un log de todas las acciones del sistema</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
              <Button onClick={() => handleSave("seguridad")}>Guardar Configuración</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
