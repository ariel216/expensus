import type { Unit, Person, Expense, Provider, MaintenanceRequest } from "@/lib/types"

// Import fake data
import unitsData from "./data/units.json"
import peopleData from "./data/people.json"
import expensesData from "./data/expenses.json"
import providersData from "./data/providers.json"
import maintenanceData from "./data/maintenance.json"
import communicationsData from "./data/communications.json"
import documentsData from "./data/documents.json"
import assembliesData from "./data/assemblies.json"

// Convert JSON data to typed objects
const units: Unit[] = unitsData.map((unit) => ({
  ...unit,
  createdAt: new Date(unit.createdAt),
  updatedAt: new Date(unit.updatedAt),
}))

const people: Person[] = peopleData.map((person) => ({
  ...person,
  createdAt: new Date(person.createdAt),
  updatedAt: new Date(person.updatedAt),
}))

const expenses: Expense[] = expensesData.map((expense) => ({
  ...expense,
  dueDate: new Date(expense.dueDate),
  paidDate: expense.paidDate ? new Date(expense.paidDate) : undefined,
  createdAt: new Date(expense.createdAt),
  updatedAt: new Date(expense.updatedAt),
}))

const providers: Provider[] = providersData.map((provider) => ({
  ...provider,
  contractStart: provider.contractStart ? new Date(provider.contractStart) : undefined,
  contractEnd: provider.contractEnd ? new Date(provider.contractEnd) : undefined,
  createdAt: new Date(provider.createdAt),
  updatedAt: new Date(provider.updatedAt),
}))

const maintenanceRequests: MaintenanceRequest[] = maintenanceData.map((request) => ({
  ...request,
  requestedDate: new Date(request.requestedDate),
  completedDate: request.completedDate ? new Date(request.completedDate) : undefined,
  createdAt: new Date(request.createdAt),
  updatedAt: new Date(request.updatedAt),
}))

const communications = communicationsData.map((comm) => ({
  ...comm,
  date: new Date(comm.date),
}))

const documents = documentsData.map((doc) => ({
  ...doc,
  uploadDate: new Date(doc.uploadDate),
}))

const assemblies = assembliesData.map((assembly) => ({
  ...assembly,
  date: new Date(assembly.date),
  createdAt: new Date(assembly.createdAt),
  updatedAt: new Date(assembly.updatedAt),
}))

// Building Service Class
export class BuildingService {
  // Units
  static async getUnits(): Promise<Unit[]> {
    return new Promise((resolve) => setTimeout(() => resolve(units), 100))
  }

  static async getUnitById(id: string): Promise<Unit | null> {
    return new Promise((resolve) => setTimeout(() => resolve(units.find((unit) => unit.id === id) || null), 100))
  }

  static async getUnitsByOwner(ownerId: string): Promise<Unit[]> {
    return new Promise((resolve) => setTimeout(() => resolve(units.filter((unit) => unit.ownerId === ownerId)), 100))
  }

  // People
  static async getPeople(): Promise<Person[]> {
    return new Promise((resolve) => setTimeout(() => resolve(people), 100))
  }

  static async getPersonById(id: string): Promise<Person | null> {
    return new Promise((resolve) => setTimeout(() => resolve(people.find((person) => person.id === id) || null), 100))
  }

  static async getOwners(): Promise<Person[]> {
    return new Promise((resolve) => setTimeout(() => resolve(people.filter((person) => person.type === "owner")), 100))
  }

  static async getTenants(): Promise<Person[]> {
    return new Promise((resolve) => setTimeout(() => resolve(people.filter((person) => person.type === "tenant")), 100))
  }

  // Expenses
  static async getExpenses(): Promise<Expense[]> {
    return new Promise((resolve) => setTimeout(() => resolve(expenses), 100))
  }

  static async getExpensesByUnit(unitId: string): Promise<Expense[]> {
    return new Promise((resolve) =>
      setTimeout(() => resolve(expenses.filter((expense) => expense.unitId === unitId)), 100),
    )
  }

  static async getPendingExpenses(): Promise<Expense[]> {
    return new Promise((resolve) =>
      setTimeout(() => resolve(expenses.filter((expense) => expense.status === "pending")), 100),
    )
  }

  static async getOverdueExpenses(): Promise<Expense[]> {
    return new Promise((resolve) =>
      setTimeout(() => resolve(expenses.filter((expense) => expense.status === "overdue")), 100),
    )
  }

  // Providers
  static async getProviders(): Promise<Provider[]> {
    return new Promise((resolve) => setTimeout(() => resolve(providers), 100))
  }

  static async getActiveProviders(): Promise<Provider[]> {
    return new Promise((resolve) =>
      setTimeout(() => resolve(providers.filter((provider) => provider.status === "active")), 100),
    )
  }

  static async getProviderById(id: string): Promise<Provider | null> {
    return new Promise((resolve) =>
      setTimeout(() => resolve(providers.find((provider) => provider.id === id) || null), 100),
    )
  }

  // Maintenance
  static async getMaintenanceRequests(): Promise<MaintenanceRequest[]> {
    return new Promise((resolve) => setTimeout(() => resolve(maintenanceRequests), 100))
  }

  static async getPendingMaintenance(): Promise<MaintenanceRequest[]> {
    return new Promise((resolve) =>
      setTimeout(() => resolve(maintenanceRequests.filter((request) => request.status === "pending")), 100),
    )
  }

  static async getMaintenanceByUnit(unitId: string): Promise<MaintenanceRequest[]> {
    return new Promise((resolve) =>
      setTimeout(() => resolve(maintenanceRequests.filter((request) => request.unitId === unitId)), 100),
    )
  }

  // Communications
  static async getCommunications() {
    return new Promise((resolve) => setTimeout(() => resolve(communications), 100))
  }

  static async getCommunicationById(id: string) {
    return new Promise((resolve) =>
      setTimeout(() => resolve(communications.find((comm) => comm.id === id) || null), 100),
    )
  }

  static async getCommunicationsByType(type: string) {
    return new Promise((resolve) => setTimeout(() => resolve(communications.filter((comm) => comm.type === type)), 100))
  }

  // Documents
  static async getDocuments() {
    return new Promise((resolve) => setTimeout(() => resolve(documents), 100))
  }

  static async getDocumentById(id: string) {
    return new Promise((resolve) => setTimeout(() => resolve(documents.find((doc) => doc.id === id) || null), 100))
  }

  static async getDocumentsByCategory(category: string) {
    return new Promise((resolve) =>
      setTimeout(() => resolve(documents.filter((doc) => doc.category === category)), 100),
    )
  }

  static async getDocumentsByAccess(access: string) {
    return new Promise((resolve) => setTimeout(() => resolve(documents.filter((doc) => doc.access === access)), 100))
  }

  // Assemblies
  static async getAssemblies() {
    return new Promise((resolve) => setTimeout(() => resolve(assemblies), 100))
  }

  static async getAssemblyById(id: string) {
    return new Promise((resolve) =>
      setTimeout(() => resolve(assemblies.find((assembly) => assembly.id === id) || null), 100),
    )
  }

  static async getScheduledAssemblies() {
    return new Promise((resolve) =>
      setTimeout(() => resolve(assemblies.filter((assembly) => assembly.status === "scheduled")), 100),
    )
  }

  static async getCompletedAssemblies() {
    return new Promise((resolve) =>
      setTimeout(() => resolve(assemblies.filter((assembly) => assembly.status === "completed")), 100),
    )
  }

  // Dashboard Statistics
  static async getDashboardStats() {
    return new Promise((resolve) =>
      setTimeout(() => {
        const totalUnits = units.length
        const occupiedUnits = units.filter((unit) => unit.status === "occupied").length
        const vacantUnits = units.filter((unit) => unit.status === "vacant").length
        const pendingExpenses = expenses.filter((expense) => expense.status === "pending").length
        const overdueExpenses = expenses.filter((expense) => expense.status === "overdue").length
        const pendingMaintenance = maintenanceRequests.filter((request) => request.status === "pending").length
        const totalMonthlyIncome = expenses
          .filter((expense) => expense.status === "paid" && expense.month === "01" && expense.year === 2024)
          .reduce((sum, expense) => sum + expense.amount, 0)

        const scheduledAssemblies = assemblies.filter((assembly) => assembly.status === "scheduled").length
        const completedAssemblies = assemblies.filter((assembly) => assembly.status === "completed").length

        resolve({
          totalUnits,
          occupiedUnits,
          vacantUnits,
          pendingExpenses,
          overdueExpenses,
          pendingMaintenance,
          totalMonthlyIncome,
          scheduledAssemblies,
          completedAssemblies,
        })
      }, 100),
    )
  }
}

// Export singleton instance
export const buildingService = BuildingService
