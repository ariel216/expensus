export interface Unit {
  id: string
  number: string
  floor: number
  type: "apartment" | "office" | "commercial"
  surface: number
  coOwnershipCoefficient: number
  ownerId: string
  tenantId?: string
  status: "occupied" | "vacant" | "maintenance"
  createdAt: Date
  updatedAt: Date
}

export interface Person {
  id: string
  name: string
  email: string
  phone: string
  document: string
  type: "owner" | "tenant"
  unitIds: string[]
  createdAt: Date
  updatedAt: Date
}

export interface Expense {
  id: string
  type: "common" | "extraordinary"
  description: string
  amount: number
  month: string
  year: number
  unitId: string
  status: "pending" | "paid" | "overdue"
  dueDate: Date
  paidDate?: Date
  createdAt: Date
  updatedAt: Date
}

export interface Payment {
  id: string
  expenseId: string
  unitId: string
  amount: number
  method: "cash" | "transfer" | "card" | "check"
  reference?: string
  paidDate: Date
  createdAt: Date
}

export interface Provider {
  id: string
  name: string
  service: string
  contact: string
  email: string
  phone: string
  contractStart?: Date
  contractEnd?: Date
  monthlyAmount?: number
  status: "active" | "inactive"
  createdAt: Date
  updatedAt: Date
}

export interface MaintenanceRequest {
  id: string
  unitId: string
  title: string
  description: string
  category: "plumbing" | "electrical" | "cleaning" | "security" | "elevator" | "other"
  priority: "low" | "medium" | "high" | "urgent"
  status: "pending" | "in-progress" | "completed" | "cancelled"
  assignedTo?: string
  cost?: number
  requestedBy: string
  requestedDate: Date
  completedDate?: Date
  createdAt: Date
  updatedAt: Date
}

export interface ReserveFund {
  id: string
  type: "income" | "expense"
  description: string
  amount: number
  category: "maintenance" | "improvement" | "emergency" | "fine" | "donation"
  date: Date
  reference?: string
  createdAt: Date
}

export interface Communication {
  id: string
  type: "notice" | "reminder" | "announcement" | "meeting"
  title: string
  content: string
  recipients: string[]
  sentDate: Date
  readBy: string[]
  createdBy: string
  createdAt: Date
}

export interface Meeting {
  id: string
  title: string
  date: Date
  agenda: string[]
  attendees: string[]
  decisions: string[]
  status: "scheduled" | "completed" | "cancelled"
  createdBy: string
  createdAt: Date
  updatedAt: Date
}

export interface Building {
  id: string
  name: string
  address: string
  totalUnits: number
  totalFloors: number
  administrator: string
  phone: string
  email: string
  createdAt: Date
  updatedAt: Date
}
