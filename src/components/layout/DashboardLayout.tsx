import { ReactNode } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useTenant } from "@/contexts/TenantContext";
import { Button } from "@/components/ui/button";
import {
  LogOut,
  Building2,
  User,
  Settings,
  Bell,
  Sparkles,
} from "lucide-react";

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const { user, logout, isSuperAdmin } = useAuth();
  const { currentOrg } = useTenant();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    if (isSuperAdmin) {
      navigate("/super-admin/login");
    } else {
      navigate("/tenant/login");
    }
  };

  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes("dashboard")) return "Dashboard";
    if (path.includes("services")) return "Services";
    if (path.includes("staff")) return "Staff";
    if (path.includes("operator")) return "Operator Desk";
    if (path.includes("service-staff")) return "Service Counter";
    return "Dashboard";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-100/20 rounded-full blur-3xl"></div>
      </div>

      {/* Top Navigation */}
      <header className="relative border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-slate-500/5">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Left Section - Brand & Org Info */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <Building2 className="h-6 w-6 text-white" />
                  </div>
                  <Sparkles className="h-3 w-3 text-white absolute -top-1 -right-1" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-900">
                    {isSuperAdmin
                      ? "Roha QMS - Super Admin"
                      : currentOrg?.name || "Roha QMS"}
                  </h1>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-slate-600">{getPageTitle()}</span>
                    {!isSuperAdmin && currentOrg && (
                      <>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-500 font-mono">
                          {currentOrg.subdomain}.qms.rohasystems.com
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - User Info & Actions */}
            <div className="flex items-center gap-4">
              {/* Notifications */}
              <Button
                variant="ghost"
                size="icon"
                className="relative h-9 w-9 rounded-lg hover:bg-slate-100"
              >
                <Bell className="h-4 w-4 text-slate-600" />
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full border-2 border-white"></span>
              </Button>

              {/* Settings */}
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 rounded-lg hover:bg-slate-100"
              >
                <Settings className="h-4 w-4 text-slate-600" />
              </Button>

              {/* User Info */}
              <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/50 border border-slate-200 backdrop-blur-sm">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-900">
                    {user?.name || user?.email}
                  </p>
                  <p className="text-xs text-slate-500 capitalize">
                    {user?.role?.replace("-", " ")}
                  </p>
                </div>
              </div>

              {/* Logout Button */}
              <Button
                variant="outline"
                onClick={handleLogout}
                className="h-9 border-2 border-slate-200 hover:border-slate-300 bg-white/50 backdrop-blur-sm"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative container mx-auto px-6 py-8">{children}</main>

      {/* Footer */}
      {/* <footer className="relative border-t border-slate-200 bg-white/50 backdrop-blur-sm mt-auto">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-blue-500" />
              <span>Powered by Roha QMS</span>
            </div>
            <div className="flex items-center gap-4">
              <span>Multi-tenant Queue Management System</span>
            </div>
          </div>
        </div>
      </footer> */}
    </div>
  );
};
