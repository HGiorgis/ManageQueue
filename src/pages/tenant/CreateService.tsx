import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useTenant } from "@/contexts/TenantContext";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { tenantApi } from "@/services/api";
import { Service } from "@/types";
import { ArrowLeft, Save, Briefcase, Sparkles } from "lucide-react";
import { toast } from "sonner";

export default function CreateService() {
  const { user } = useAuth();
  const { currentOrg } = useTenant();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const serviceId = searchParams.get("id");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    prefix: "",
  });

  useEffect(() => {
    if (!user || !currentOrg || user.role !== "admin") {
      navigate("/tenant/dashboard");
      return;
    }
    if (serviceId) {
      loadService();
    }
  }, [user, currentOrg, serviceId, navigate]);

  const loadService = async () => {
    if (!serviceId) return;
    try {
      const service = await tenantApi.getService(serviceId);
      if (service) {
        setFormData({
          name: service.name,
          description: service.description || "",
          prefix: service.prefix,
        });
      }
    } catch (error) {
      toast.error("Failed to load service");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentOrg) return;
    setLoading(true);

    try {
      if (serviceId) {
        await tenantApi.updateService(serviceId, formData);
        toast.success("Service updated successfully!");
      } else {
        await tenantApi.createService({
          ...formData,
          orgId: currentOrg.id,
        });
        toast.success("Service created successfully!");
      }
      navigate("/tenant/services");
    } catch (error) {
      toast.error(`Failed to ${serviceId ? "update" : "create"} service`);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Auto-generate prefix from name
    if (field === "name" && !serviceId) {
      const prefix = value
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "")
        .substring(0, 5);
      setFormData((prev) => ({ ...prev, prefix }));
    }
  };

  return (
    <DashboardLayout>
      <PageHeader
        title={serviceId ? "Edit Service" : "Create Service"}
        description={
          serviceId
            ? "Update service configuration"
            : "Configure a new service type for your organization"
        }
        backButton
        backUrl="/tenant/services"
        badge={serviceId ? "Editing" : "New"}
      />

      <div className="max-w-2xl mx-auto">
        <Card className="group relative bg-white/80 backdrop-blur-sm border border-slate-200 shadow-2xl shadow-slate-500/10 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
          {/* Accent Border */}
          <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-blue-500 to-emerald-600 rounded-t-lg"></div>

          <CardContent className="pt-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <Briefcase className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Service Details
                </h2>
                <p className="text-slate-600">
                  Configure the service name, prefix, and description
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Service Name */}
              <div className="space-y-3">
                <Label htmlFor="name" className="text-slate-700 font-semibold">
                  Service Name *
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="e.g., Doctor Consultation, Customer Support, Technical Service"
                  required
                  className="h-12 border-2 border-slate-200 focus:border-blue-500 transition-colors bg-white/50"
                />
              </div>

              {/* Ticket Prefix */}
              <div className="space-y-3">
                <Label
                  htmlFor="prefix"
                  className="text-slate-700 font-semibold"
                >
                  Ticket Prefix *
                </Label>
                <Input
                  id="prefix"
                  value={formData.prefix}
                  onChange={(e) =>
                    handleChange("prefix", e.target.value.toUpperCase())
                  }
                  placeholder="e.g., DOC, SUPPORT, TECH"
                  maxLength={5}
                  required
                  className="h-12 border-2 border-slate-200 focus:border-blue-500 transition-colors bg-white/50 font-mono text-lg"
                />
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Sparkles className="h-4 w-4 text-blue-500" />
                  <span>
                    Used for ticket numbers (e.g., {formData.prefix || "DOC"}
                    -001)
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-3">
                <Label
                  htmlFor="description"
                  className="text-slate-700 font-semibold"
                >
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  placeholder="Brief description of this service and what customers can expect..."
                  rows={4}
                  className="border-2 border-slate-200 focus:border-blue-500 transition-colors bg-white/50 resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-slate-200">
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 group/btn bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl h-12 text-base font-semibold"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      {serviceId ? "Updating..." : "Creating..."}
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-5 w-5 group-hover/btn:scale-110 transition-transform" />
                      {serviceId ? "Update Service" : "Create Service"}
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/tenant/services")}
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
