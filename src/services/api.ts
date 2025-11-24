import { Organization, Staff, Service, Ticket, AuthUser, CustomerRequest } from "@/types";

// In-memory storage with persistence via localStorage
const STORAGE_KEY = "roha_qms_data";

interface MockDatabase {
  organizations: Organization[];
  staff: Staff[];
  services: Service[];
  tickets: Ticket[];
  customerRequests: CustomerRequest[];
}

// Initialize with sample data
const initializeDatabase = (): MockDatabase => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }

  // Default super admin org
  const defaultOrg: Organization = {
    id: "org-1",
    name: "City Hospital",
    subdomain: "city-hospital",
    adminEmail: "admin@cityhospital.com",
    adminPassword: "admin123",
    isActive: true,
    createdAt: Date.now(),
  };

  const defaultServices: Service[] = [
    {
      id: "srv-1",
      orgId: "org-1",
      name: "Doctor Consultation",
      description: "General physician consultation",
      prefix: "DOC",
      createdAt: Date.now(),
    },
    {
      id: "srv-2",
      orgId: "org-1",
      name: "Laboratory",
      description: "Lab tests and diagnostics",
      prefix: "LAB",
      createdAt: Date.now(),
    },
  ];

  const defaultStaff: Staff[] = [
    {
      id: "staff-1",
      orgId: "org-1",
      name: "Admin User",
      email: "admin@cityhospital.com",
      password: "admin123",
      role: "admin",
      createdAt: Date.now(),
    },
    {
      id: "staff-2",
      orgId: "org-1",
      name: "John Operator",
      email: "operator@cityhospital.com",
      password: "operator123",
      role: "operator",
      createdAt: Date.now(),
    },
    {
      id: "staff-3",
      orgId: "org-1",
      name: "Dr. Smith",
      email: "doctor@cityhospital.com",
      password: "doctor123",
      role: "service-staff",
      serviceId: "srv-1",
      createdAt: Date.now(),
    },
  ];

  return {
    organizations: [defaultOrg],
    staff: defaultStaff,
    services: defaultServices,
    tickets: [],
    customerRequests: [],
  };
};

let database: MockDatabase = initializeDatabase();

// Persist to localStorage
const persist = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
};

// Delay to simulate API call
const delay = (ms: number = 300) => new Promise((resolve) => setTimeout(resolve, ms));

// Generate unique ID
const generateId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// ===== SUPER ADMIN APIs =====

export const superAdminApi = {
  login: async (email: string, password: string): Promise<{ success: boolean; message?: string }> => {
    await delay();
    // Super admin credentials (hardcoded)
    if (email === "superadmin@roha.com" && password === "superadmin123") {
      return { success: true };
    }
    return { success: false, message: "Invalid credentials" };
  },

  getOrganizations: async (): Promise<Organization[]> => {
    await delay();
    return [...database.organizations];
  },

  getOrganization: async (id: string): Promise<Organization | null> => {
    await delay();
    return database.organizations.find((org) => org.id === id) || null;
  },

  createOrganization: async (data: Omit<Organization, "id" | "createdAt">): Promise<Organization> => {
    await delay();
    const newOrg: Organization = {
      ...data,
      id: generateId("org"),
      createdAt: Date.now(),
    };
    database.organizations.push(newOrg);

    // Auto-create admin staff for this org
    const adminStaff: Staff = {
      id: generateId("staff"),
      orgId: newOrg.id,
      name: `${newOrg.name} Admin`,
      email: data.adminEmail,
      password: data.adminPassword,
      role: "admin",
      createdAt: Date.now(),
    };
    database.staff.push(adminStaff);

    persist();
    return newOrg;
  },

  updateOrganization: async (id: string, data: Partial<Organization>): Promise<Organization | null> => {
    await delay();
    const index = database.organizations.findIndex((org) => org.id === id);
    if (index === -1) return null;

    database.organizations[index] = { ...database.organizations[index], ...data };
    persist();
    return database.organizations[index];
  },

  deleteOrganization: async (id: string): Promise<boolean> => {
    await delay();
    const index = database.organizations.findIndex((org) => org.id === id);
    if (index === -1) return false;

    database.organizations.splice(index, 1);
    // Also remove all related data
    database.staff = database.staff.filter((s) => s.orgId !== id);
    database.services = database.services.filter((s) => s.orgId !== id);
    database.tickets = database.tickets.filter((t) => t.orgId !== id);
    persist();
    return true;
  },
};

// ===== TENANT/ORG APIs =====

export const tenantApi = {
  login: async (email: string, password: string, orgId: string): Promise<{ success: boolean; user?: AuthUser; message?: string }> => {
    await delay();
    const staff = database.staff.find((s) => s.orgId === orgId && s.email === email && s.password === password);
    if (!staff) {
      return { success: false, message: "Invalid credentials" };
    }

    const user: AuthUser = {
      id: staff.id,
      email: staff.email,
      role: staff.role,
      orgId: staff.orgId,
      name: staff.name,
    };
    return { success: true, user };
  },

  // Services
  getServices: async (orgId: string): Promise<Service[]> => {
    await delay();
    return database.services.filter((s) => s.orgId === orgId);
  },

  getService: async (id: string): Promise<Service | null> => {
    await delay();
    return database.services.find((s) => s.id === id) || null;
  },

  createService: async (data: Omit<Service, "id" | "createdAt">): Promise<Service> => {
    await delay();
    const newService: Service = {
      ...data,
      id: generateId("srv"),
      createdAt: Date.now(),
    };
    database.services.push(newService);
    persist();
    return newService;
  },

  updateService: async (id: string, data: Partial<Service>): Promise<Service | null> => {
    await delay();
    const index = database.services.findIndex((s) => s.id === id);
    if (index === -1) return null;

    database.services[index] = { ...database.services[index], ...data };
    persist();
    return database.services[index];
  },

  deleteService: async (id: string): Promise<boolean> => {
    await delay();
    const index = database.services.findIndex((s) => s.id === id);
    if (index === -1) return false;

    database.services.splice(index, 1);
    persist();
    return true;
  },

  // Staff
  getStaff: async (orgId: string): Promise<Staff[]> => {
    await delay();
    return database.staff.filter((s) => s.orgId === orgId);
  },

  getStaffMember: async (id: string): Promise<Staff | null> => {
    await delay();
    return database.staff.find((s) => s.id === id) || null;
  },

  createStaff: async (data: Omit<Staff, "id" | "createdAt">): Promise<Staff> => {
    await delay();
    const newStaff: Staff = {
      ...data,
      id: generateId("staff"),
      createdAt: Date.now(),
    };
    database.staff.push(newStaff);
    persist();
    return newStaff;
  },

  updateStaff: async (id: string, data: Partial<Staff>): Promise<Staff | null> => {
    await delay();
    const index = database.staff.findIndex((s) => s.id === id);
    if (index === -1) return null;

    database.staff[index] = { ...database.staff[index], ...data };
    persist();
    return database.staff[index];
  },

  deleteStaff: async (id: string): Promise<boolean> => {
    await delay();
    const index = database.staff.findIndex((s) => s.id === id);
    if (index === -1) return false;

    database.staff.splice(index, 1);
    persist();
    return true;
  },

  // Tickets/Queue
  getTickets: async (orgId: string, filters?: { serviceId?: string; status?: string }): Promise<Ticket[]> => {
    await delay();
    let tickets = database.tickets.filter((t) => t.orgId === orgId);
    if (filters?.serviceId) {
      tickets = tickets.filter((t) => t.serviceId === filters.serviceId);
    }
    if (filters?.status) {
      tickets = tickets.filter((t) => t.status === filters.status);
    }
    return tickets.sort((a, b) => a.createdAt - b.createdAt);
  },

  getTicket: async (id: string): Promise<Ticket | null> => {
    await delay();
    return database.tickets.find((t) => t.id === id) || null;
  },

  createTicket: async (data: { orgId: string; serviceId: string; customerName?: string }): Promise<Ticket> => {
    await delay();
    const service = database.services.find((s) => s.id === data.serviceId);
    if (!service) throw new Error("Service not found");

    // Check if customer already has active ticket for this service
    const existingActive = database.tickets.find(
      (t) =>
        t.orgId === data.orgId &&
        t.serviceId === data.serviceId &&
        t.customerName === data.customerName &&
        (t.status === "waiting" || t.status === "serving")
    );

    if (existingActive) {
      throw new Error("Customer already has an active ticket for this service");
    }

    // Generate ticket number
    const serviceTickets = database.tickets.filter((t) => t.serviceId === data.serviceId);
    const ticketCount = serviceTickets.length + 1;
    const number = `${service.prefix}-${ticketCount.toString().padStart(3, "0")}`;

    const newTicket: Ticket = {
      id: generateId("ticket"),
      orgId: data.orgId,
      serviceId: data.serviceId,
      serviceName: service.name,
      number,
      status: "waiting",
      customerName: data.customerName,
      createdAt: Date.now(),
    };

    database.tickets.push(newTicket);
    persist();
    return newTicket;
  },

  updateTicket: async (id: string, data: Partial<Ticket>): Promise<Ticket | null> => {
    await delay();
    const index = database.tickets.findIndex((t) => t.id === id);
    if (index === -1) return null;

    database.tickets[index] = { ...database.tickets[index], ...data };
    persist();
    return database.tickets[index];
  },

  callNextTicket: async (serviceId: string, staffId: string): Promise<Ticket | null> => {
    await delay();
    const nextTicket = database.tickets.find((t) => t.serviceId === serviceId && t.status === "waiting");
    if (!nextTicket) return null;

    const staff = database.staff.find((s) => s.id === staffId);
    nextTicket.status = "serving";
    nextTicket.staffId = staffId;
    nextTicket.staffName = staff?.name;
    nextTicket.calledAt = Date.now();
    persist();
    return nextTicket;
  },

  completeTicket: async (id: string): Promise<Ticket | null> => {
    await delay();
    const ticket = database.tickets.find((t) => t.id === id);
    if (!ticket) return null;

    ticket.status = "completed";
    ticket.completedAt = Date.now();
    persist();
    return ticket;
  },

  declineTicket: async (id: string): Promise<Ticket | null> => {
    await delay();
    const ticket = database.tickets.find((t) => t.id === id);
    if (!ticket) return null;

    ticket.status = "declined";
    ticket.completedAt = Date.now();
    persist();
    return ticket;
  },

  // Customer Requests
  getCustomerRequests: async (orgId: string, status?: string): Promise<CustomerRequest[]> => {
    await delay();
    let requests = database.customerRequests.filter((r) => r.orgId === orgId);
    if (status) {
      requests = requests.filter((r) => r.status === status);
    }
    return requests.sort((a, b) => a.createdAt - b.createdAt);
  },

  createCustomerRequest: async (data: { orgId: string; customerName: string; requestReason: string }): Promise<CustomerRequest> => {
    await delay();
    const newRequest: CustomerRequest = {
      id: generateId("req"),
      orgId: data.orgId,
      customerName: data.customerName,
      requestReason: data.requestReason,
      status: "pending",
      createdAt: Date.now(),
    };
    database.customerRequests.push(newRequest);
    persist();
    return newRequest;
  },

  updateCustomerRequest: async (id: string, data: Partial<CustomerRequest>): Promise<CustomerRequest | null> => {
    await delay();
    const index = database.customerRequests.findIndex((r) => r.id === id);
    if (index === -1) return null;

    database.customerRequests[index] = { ...database.customerRequests[index], ...data };
    persist();
    return database.customerRequests[index];
  },
};
