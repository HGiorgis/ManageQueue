import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { TenantProvider } from "@/contexts/TenantContext";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Super Admin
import SuperAdminLogin from "./pages/super-admin/SuperAdminLogin";
import SuperAdminDashboard from "./pages/super-admin/SuperAdminDashboard";
import CreateOrganization from "./pages/super-admin/CreateOrganization";

// Tenant
import TenantLogin from "./pages/tenant/TenantLogin";
import TenantDashboard from "./pages/tenant/TenantDashboard";
import ServicesPage from "./pages/tenant/ServicesPage";
import CreateService from "./pages/tenant/CreateService";
import StaffPage from "./pages/tenant/StaffPage";
import CreateStaff from "./pages/tenant/CreateStaff";
import OperatorPage from "./pages/tenant/OperatorPage";
import ServiceStaffPage from "./pages/tenant/ServiceStaffPage";
import DisplayPage from "./pages/tenant/DisplayPage";
import CustomerRequestPage from "./pages/tenant/CustomerRequestPage";
import TicketView from "./pages/tenant/TicketView";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TenantProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              
              {/* Super Admin Routes */}
              <Route path="/super-admin/login" element={<SuperAdminLogin />} />
              <Route path="/super-admin/dashboard" element={<SuperAdminDashboard />} />
              <Route path="/super-admin/organizations/create" element={<CreateOrganization />} />
              <Route path="/super-admin/organizations/:id" element={<CreateOrganization />} />
              
              {/* Tenant Routes */}
              <Route path="/tenant/login" element={<TenantLogin />} />
              <Route path="/tenant/dashboard" element={<TenantDashboard />} />
              <Route path="/tenant/services" element={<ServicesPage />} />
              <Route path="/tenant/services/create" element={<CreateService />} />
              <Route path="/tenant/staff" element={<StaffPage />} />
              <Route path="/tenant/staff/create" element={<CreateStaff />} />
              <Route path="/tenant/queue/operator" element={<OperatorPage />} />
              <Route path="/tenant/queue/service-staff" element={<ServiceStaffPage />} />
              <Route path="/tenant/queue/display" element={<DisplayPage />} />
              <Route path="/tenant/:orgId/customer-request" element={<CustomerRequestPage />} />
              <Route path="/tenant/tickets/:ticketId" element={<TicketView />} />
              
              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </TenantProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
