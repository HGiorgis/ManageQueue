import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useTenant } from "@/contexts/TenantContext";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { tenantApi } from "@/services/api";
import { Service } from "@/types";
import {
  Plus,
  Edit,
  Trash2,
  Briefcase,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

export default function ServicesPage() {
  const { user } = useAuth();
  const { currentOrg } = useTenant();
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !currentOrg || user.role !== "admin") {
      navigate("/tenant/dashboard");
      return;
    }
    loadServices();
  }, [user, currentOrg, navigate]);

  const loadServices = async () => {
    if (!currentOrg) return;
    setLoading(true);
    try {
      const data = await tenantApi.getServices(currentOrg.id);
      setServices(data);
    } catch (error) {
      toast.error("Failed to load services");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (service: Service) => {
    if (!confirm(`Are you sure you want to delete "${service.name}"?`)) {
      return;
    }
    try {
      await tenantApi.deleteService(service.id);
      toast.success("Service deleted successfully");
      loadServices();
    } catch (error) {
      toast.error("Failed to delete service");
    }
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Services Management"
        description="Create and manage service types for your organization"
        action={{
          label: "Add Service",
          onClick: () => navigate("/tenant/services/create"),
          icon: Plus,
          variant: "gradient",
        }}
        backButton
      />

      {loading ? (
        <div className="text-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading services...</p>
        </div>
      ) : services.length === 0 ? (
        <Card className="text-center py-16 bg-white/80 backdrop-blur-sm border border-slate-200">
          <CardContent>
            <div className="relative inline-block mb-6">
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20 mx-auto">
                <Briefcase className="h-8 w-8 text-white" />
              </div>
              <Sparkles className="h-5 w-5 text-blue-300 absolute -top-1 -right-1" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              No Services Yet
            </h3>
            <p className="text-slate-600 mb-6 max-w-md mx-auto">
              Create your first service to start managing your queue system
              efficiently.
            </p>
            <Button
              onClick={() => navigate("/tenant/services/create")}
              className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl"
            >
              <Plus className="mr-2 h-5 w-5" />
              Create First Service
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.id}
              className="group relative bg-white/80 backdrop-blur-sm border border-slate-200 hover:border-slate-300 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-500/10"
            >
              {/* Accent Border */}
              <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-t-lg"></div>

              <CardHeader className="pb-4 pt-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Briefcase className="h-6 w-6 text-blue-600" />
                  </div>
                  <Badge variant="secondary" className="text-sm font-mono">
                    {service.prefix}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-slate-900 group-hover:text-slate-800 transition-colors mb-2">
                  {service.name}
                </CardTitle>
                <CardDescription className="text-slate-600 leading-relaxed">
                  {service.description || "No description provided"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      navigate(`/tenant/services/create?id=${service.id}`)
                    }
                    className="flex-1 group/btn border-slate-200 hover:border-slate-300 bg-white/50 backdrop-blur-sm"
                  >
                    <Edit className="mr-2 h-3 w-3 group-hover/btn:scale-110 transition-transform" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(service)}
                    className="group/btn"
                  >
                    <Trash2 className="h-3 w-3 group-hover/btn:scale-110 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
