import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useTenant } from "@/contexts/TenantContext";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { tenantApi } from "@/services/api";
import { Staff, Service, StaffRole } from "@/types";
import { ArrowLeft, Save, Users, Mail, Key, Sparkles } from "lucide-react";
import { toast } from "sonner";

export default function CreateStaff() {
  const { user } = useAuth();
  const { currentOrg } = useTenant();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const staffId = searchParams.get("id");
  const [loading, setLoading] = useState(false);
  const [services, setServices] = useState<Service[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "operator" as StaffRole,
    serviceId: "",
  });

  useEffect(() => {
    if (!user || !currentOrg || user.role !== "admin") {
      navigate("/tenant/dashboard");
      return;
    }
    loadServices();
    if (staffId) {
      loadStaff();
    }
  }, [user, currentOrg, staffId, navigate]);

  const loadServices = async () => {
    if (!currentOrg) return;
    try {
      const data = await tenantApi.getServices(currentOrg.id);
      setServices(data);
    } catch (error) {
      toast.error("Failed to load services");
    }
  };

  const loadStaff = async () => {
    if (!staffId) return;
    try {
      const staffMember = await tenantApi.getStaffMember(staffId);
      if (staffMember) {
        setFormData({
          name: staffMember.name,
          email: staffMember.email,
          password: staffMember.password,
          role: staffMember.role,
          serviceId: staffMember.serviceId || "",
        });
      }
    } catch (error) {
      toast.error("Failed to load staff member");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentOrg) return;
    setLoading(true);

    try {
      const staffData = {
        ...formData,
        orgId: currentOrg.id,
        serviceId:
          formData.role === "service-staff" ? formData.serviceId : undefined,
      };

      if (staffId) {
        await tenantApi.updateStaff(staffId, staffData);
        toast.success("Staff member updated successfully!");
      } else {
        await tenantApi.createStaff(staffData);
        toast.success("Staff member created successfully!");
      }
      navigate("/tenant/staff");
    } catch (error) {
      toast.error(`Failed to ${staffId ? "update" : "create"} staff member`);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const getRoleDescription = (role: StaffRole) => {
    const descriptions = {
      admin: "Full access to all features and settings",
      operator: "Can create tickets and process customer requests",
      "service-staff": "Serves customers and manages service queue",
      display: "View-only access for display screens",
    };
    return descriptions[role] || "";
  };

  return (
    <DashboardLayout>
      <PageHeader
        title={staffId ? "Edit Staff Member" : "Add Staff Member"}
        description={
          staffId
            ? "Update staff member details and permissions"
            : "Create a new staff account with specific role and permissions"
        }
        backButton
        backUrl="/tenant/staff"
        badge={staffId ? "Editing" : "New"}
      />

      <div className="max-w-2xl mx-auto">
        <Card className="group relative bg-white/80 backdrop-blur-sm border border-slate-200 shadow-2xl shadow-slate-500/10 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500">
          {/* Accent Border */}
          <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-purple-500 to-pink-600 rounded-t-lg"></div>

          <CardContent className="pt-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-xl bg-purple-50 flex items-center justify-center">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Staff Information
                </h2>
                <p className="text-slate-600">
                  Configure staff details, role, and service assignment
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label
                    htmlFor="name"
                    className="text-slate-700 font-semibold"
                  >
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="John Doe"
                    required
                    className="h-12 border-2 border-slate-200 focus:border-purple-500 transition-colors bg-white/50"
                  />
                </div>

                <div className="space-y-3">
                  <Label
                    htmlFor="email"
                    className="text-slate-700 font-semibold"
                  >
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="john@example.com"
                    required
                    className="h-12 border-2 border-slate-200 focus:border-purple-500 transition-colors bg-white/50"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-3">
                <Label
                  htmlFor="password"
                  className="text-slate-700 font-semibold flex items-center gap-2"
                >
                  <Key className="h-4 w-4" />
                  Password *
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  placeholder="Enter secure password"
                  required
                  className="h-12 border-2 border-slate-200 focus:border-purple-500 transition-colors bg-white/50"
                />
                {!staffId && (
                  <p className="text-sm text-slate-600">
                    Staff will use this password to log into their account
                  </p>
                )}
              </div>

              {/* Role Selection */}
              <div className="space-y-3">
                <Label htmlFor="role" className="text-slate-700 font-semibold">
                  Role *
                </Label>
                <Select
                  value={formData.role}
                  onValueChange={(value) => handleChange("role", value)}
                >
                  <SelectTrigger className="h-12 border-2 border-slate-200 focus:border-purple-500 transition-colors bg-white/50">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin" className="text-base">
                      <div className="flex flex-col">
                        <span className="font-semibold">Admin</span>
                        <span className="text-sm text-slate-500">
                          Full system access
                        </span>
                      </div>
                    </SelectItem>
                    <SelectItem value="operator" className="text-base">
                      <div className="flex flex-col">
                        <span className="font-semibold">Operator</span>
                        <span className="text-sm text-slate-500">
                          Creates and manages tickets
                        </span>
                      </div>
                    </SelectItem>
                    <SelectItem value="service-staff" className="text-base">
                      <div className="flex flex-col">
                        <span className="font-semibold">Service Staff</span>
                        <span className="text-sm text-slate-500">
                          Serves customers at counter
                        </span>
                      </div>
                    </SelectItem>
                    <SelectItem value="display" className="text-base">
                      <div className="flex flex-col">
                        <span className="font-semibold">
                          Display Controller
                        </span>
                        <span className="text-sm text-slate-500">
                          Manages display screens
                        </span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                  <p className="text-sm text-slate-700">
                    <span className="font-semibold">Role Description:</span>{" "}
                    {getRoleDescription(formData.role)}
                  </p>
                </div>
              </div>

              {/* Service Assignment */}
              {formData.role === "service-staff" && (
                <div className="space-y-3">
                  <Label
                    htmlFor="service"
                    className="text-slate-700 font-semibold"
                  >
                    Assigned Service *
                  </Label>
                  <Select
                    value={formData.serviceId}
                    onValueChange={(value) => handleChange("serviceId", value)}
                  >
                    <SelectTrigger className="h-12 border-2 border-slate-200 focus:border-purple-500 transition-colors bg-white/50">
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem
                          key={service.id}
                          value={service.id}
                          className="text-base"
                        >
                          {service.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {services.length === 0 && (
                    <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
                      <p className="text-sm text-amber-700 flex items-center gap-2">
                        <Sparkles className="h-4 w-4" />
                        No services available. Please create services first.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-slate-200">
                <Button
                  type="submit"
                  disabled={
                    loading ||
                    (formData.role === "service-staff" && !formData.serviceId)
                  }
                  className="flex-1 group/btn bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg hover:shadow-xl h-12 text-base font-semibold"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      {staffId ? "Updating..." : "Creating..."}
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-5 w-5 group-hover/btn:scale-110 transition-transform" />
                      {staffId ? "Update Staff Member" : "Add Staff Member"}
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/tenant/staff")}
                  className="h-12 border-2 border-slate-200 hover:border-slate-300 bg-white/50 backdrop-blur-sm"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
