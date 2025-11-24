import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { superAdminApi } from "@/services/api";
import { ArrowLeft, Save } from "lucide-react";
import { toast } from "sonner";

export default function CreateOrganization() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    subdomain: "",
    adminEmail: "",
    adminPassword: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await superAdminApi.createOrganization({
        ...formData,
        isActive: true,
      });
      toast.success("Organization created successfully!");
      navigate("/super-admin/dashboard");
    } catch (error) {
      toast.error("Failed to create organization");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Auto-generate subdomain from name
    if (field === "name") {
      const subdomain = value
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");
      setFormData((prev) => ({ ...prev, subdomain }));
    }
  };

  if (!user || user.role !== "super-admin") {
    navigate("/super-admin/login");
    return null;
  }

  return (
    <DashboardLayout>
      <PageHeader
        title="Create Organization"
        description="Set up a new organization with its own subdomain and admin account"
      />

      <div className="max-w-2xl">
        <Button
          variant="ghost"
          onClick={() => navigate("/super-admin/dashboard")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>

        <Card className="shadow-medium animate-slide-up">
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Organization Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="e.g., City Hospital"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subdomain">Subdomain *</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="subdomain"
                    value={formData.subdomain}
                    onChange={(e) => handleChange("subdomain", e.target.value)}
                    placeholder="city-hospital"
                    required
                  />
                  <span className="text-sm text-muted-foreground whitespace-nowrap">
                    .qms.rohasystems.com
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  This will be the organization's unique URL
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="adminEmail">Admin Email *</Label>
                <Input
                  id="adminEmail"
                  type="email"
                  value={formData.adminEmail}
                  onChange={(e) => handleChange("adminEmail", e.target.value)}
                  placeholder="admin@cityhospital.com"
                  required
                />
                <p className="text-sm text-muted-foreground">
                  The admin account email for this organization
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="adminPassword">Admin Password *</Label>
                <Input
                  id="adminPassword"
                  type="password"
                  value={formData.adminPassword}
                  onChange={(e) =>
                    handleChange("adminPassword", e.target.value)
                  }
                  placeholder="Secure password"
                  required
                />
                <p className="text-sm text-muted-foreground">
                  The admin will use this to log in
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="submit" disabled={loading} className="flex-1">
                  <Save className="mr-2 h-4 w-4" />
                  {loading ? "Creating..." : "Create Organization"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/super-admin/dashboard")}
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
