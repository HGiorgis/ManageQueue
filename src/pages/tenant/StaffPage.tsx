import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useTenant } from "@/contexts/TenantContext";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { tenantApi } from "@/services/api";
import { Staff, Service } from "@/types";
import {
  Plus,
  Edit,
  Trash2,
  Users,
  Mail,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";

export default function StaffPage() {
  const { user } = useAuth();
  const { currentOrg } = useTenant();
  const navigate = useNavigate();
  const [staff, setStaff] = useState<Staff[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !currentOrg || user.role !== "admin") {
      navigate("/tenant/dashboard");
      return;
    }
    loadData();
  }, [user, currentOrg, navigate]);

  const loadData = async () => {
    if (!currentOrg) return;
    setLoading(true);
    try {
      const [staffData, servicesData] = await Promise.all([
        tenantApi.getStaff(currentOrg.id),
        tenantApi.getServices(currentOrg.id),
      ]);
      setStaff(staffData);
      setServices(servicesData);
    } catch (error) {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (staffMember: Staff) => {
    if (!confirm(`Are you sure you want to delete "${staffMember.name}"?`)) {
      return;
    }
    try {
      await tenantApi.deleteStaff(staffMember.id);
      toast.success("Staff member deleted successfully");
      loadData();
    } catch (error) {
      toast.error("Failed to delete staff member");
    }
  };

  const getRoleLabel = (role: string) => {
    const labels: Record<string, { label: string; className: string }> = {
      admin: {
        label: "Admin",
        className: "bg-blue-100 text-blue-700 border-blue-200",
      },
      operator: {
        label: "Operator",
        className: "bg-amber-100 text-amber-700 border-amber-200",
      },
      "service-staff": {
        label: "Service Staff",
        className: "bg-emerald-100 text-emerald-700 border-emerald-200",
      },
      display: {
        label: "Display",
        className: "bg-slate-100 text-slate-700 border-slate-200",
      },
    };
    return labels[role] || { label: role, className: "" };
  };

  const getServiceName = (serviceId?: string) => {
    if (!serviceId) return "-";
    const service = services.find((s) => s.id === serviceId);
    return service?.name || "-";
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Staff Management"
        description="Manage staff members, roles, and service assignments"
        action={{
          label: "Add Staff",
          onClick: () => navigate("/tenant/staff/create"),
          icon: Plus,
          variant: "gradient",
        }}
        backButton
      />

      {loading ? (
        <div className="text-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading staff members...</p>
        </div>
      ) : staff.length === 0 ? (
        <Card className="text-center py-16 bg-white/80 backdrop-blur-sm border border-slate-200">
          <CardContent>
            <div className="relative inline-block mb-6">
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20 mx-auto">
                <Users className="h-8 w-8 text-white" />
              </div>
              <Sparkles className="h-5 w-5 text-purple-300 absolute -top-1 -right-1" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              No Staff Members
            </h3>
            <p className="text-slate-600 mb-6 max-w-md mx-auto">
              Add your first staff member to start managing your team and
              service assignments.
            </p>
            <Button
              onClick={() => navigate("/tenant/staff/create")}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg hover:shadow-xl"
            >
              <Plus className="mr-2 h-5 w-5" />
              Add First Staff Member
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-white/80 backdrop-blur-sm border border-slate-200 shadow-lg shadow-slate-500/10">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50/50 hover:bg-slate-50/50">
                  <TableHead className="font-semibold text-slate-900">
                    Staff Member
                  </TableHead>
                  <TableHead className="font-semibold text-slate-900">
                    Contact
                  </TableHead>
                  <TableHead className="font-semibold text-slate-900">
                    Role
                  </TableHead>
                  <TableHead className="font-semibold text-slate-900">
                    Service
                  </TableHead>
                  <TableHead className="font-semibold text-slate-900 text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {staff.map((member) => {
                  const roleConfig = getRoleLabel(member.role);
                  return (
                    <TableRow
                      key={member.id}
                      className="group hover:bg-slate-50/50 transition-colors"
                    >
                      <TableCell className="font-semibold text-slate-900">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center">
                            <Users className="h-5 w-5 text-white" />
                          </div>
                          {member.name}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-slate-600">
                          <Mail className="h-4 w-4" />
                          {member.email}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`font-medium ${roleConfig.className}`}
                        >
                          {roleConfig.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-600">
                        {getServiceName(member.serviceId)}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              navigate(`/tenant/staff/create?id=${member.id}`)
                            }
                            className="group/btn border-slate-200 hover:border-slate-300 bg-white/50 backdrop-blur-sm"
                          >
                            <Edit className="h-3 w-3 group-hover/btn:scale-110 transition-transform" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDelete(member)}
                            className="group/btn"
                          >
                            <Trash2 className="h-3 w-3 group-hover/btn:scale-110 transition-transform" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </DashboardLayout>
  );
}
