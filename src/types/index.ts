// Organization / Tenant
export interface Organization {
  id: string;
  name: string;
  subdomain: string;
  adminEmail: string;
  adminPassword: string;
  isActive: boolean;
  createdAt: number;
}

// Staff roles
export type StaffRole = "operator" | "service-staff" | "admin" | "display";

export interface Staff {
  id: string;
  orgId: string;
  name: string;
  email: string;
  password: string;
  role: StaffRole;
  serviceId?: string; // for service-staff
  createdAt: number;
}

// Service
export interface Service {
  id: string;
  orgId: string;
  name: string;
  description?: string;
  prefix: string; // e.g., "DOC", "LAB", "PHARM"
  createdAt: number;
}

// Ticket status
export type TicketStatus = "waiting" | "serving" | "completed" | "declined";

export interface Ticket {
  id: string;
  orgId: string;
  serviceId: string;
  serviceName: string;
  number: string; // e.g., "DOC-001", "LAB-003"
  status: TicketStatus;
  customerId?: string;
  customerName?: string;
  staffId?: string; // who is serving
  staffName?: string;
  createdAt: number;
  calledAt?: number;
  completedAt?: number;
}

// Customer Request
export interface CustomerRequest {
  id: string;
  orgId: string;
  customerName: string;
  requestReason: string;
  status: "pending" | "processing" | "completed";
  createdAt: number;
  processedBy?: string;
}

// Auth user context
export interface AuthUser {
  id: string;
  email: string;
  role: "super-admin" | StaffRole;
  orgId?: string;
  name?: string;
}
