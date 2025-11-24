import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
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
import { superAdminApi } from "@/services/api";
import { Organization } from "@/types";
import { Building2, Plus, Edit, Trash2, Power, PowerOff } from "lucide-react";
import { toast } from "sonner";

export default function SuperAdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== "super-admin") {
      navigate("/super-admin/login");
      return;
    }
    loadOrganizations();
  }, [user, navigate]);

  const loadOrganizations = async () => {
    setLoading(true);
    try {
      const orgs = await superAdminApi.getOrganizations();
      setOrganizations(orgs);
    } catch (error) {
      toast.error("Failed to load organizations");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (org: Organization) => {
    try {
      await superAdminApi.updateOrganization(org.id, {
        isActive: !org.isActive,
      });
      toast.success(
        `Organization ${
          org.isActive ? "deactivated" : "activated"
        } successfully`
      );
      loadOrganizations();
    } catch (error) {
      toast.error("Failed to update organization");
    }
  };

  const handleDelete = async (org: Organization) => {
    if (
      !confirm(
        `Are you sure you want to delete "${org.name}"? This action cannot be undone.`
      )
    ) {
      return;
    }
    try {
      await superAdminApi.deleteOrganization(org.id);
      toast.success("Organization deleted successfully");
      loadOrganizations();
    } catch (error) {
      toast.error("Failed to delete organization");
    }
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Organizations"
        description="Manage all registered organizations"
        action={{
          label: "Create Organization",
          onClick: () => navigate("/super-admin/organizations/create"),
          icon: Plus,
        }}
      />

      {loading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading organizations...</p>
        </div>
      ) : organizations.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <Building2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">
              No organizations yet. Create your first one!
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {organizations.map((org) => (
            <Card key={org.id} className="hover-lift animate-fade-in">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="flex items-center gap-2">
                      {org.name}
                      <Badge
                        variant={org.isActive ? "default" : "secondary"}
                        className="ml-auto"
                      >
                        {org.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </CardTitle>
                    <CardDescription className="mt-2">
                      {org.subdomain}.qms.rohasystems.com
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Admin Email:</span>
                    <span className="font-medium">{org.adminEmail}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Created:</span>
                    <span className="font-medium">
                      {new Date(org.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      navigate(`/super-admin/organizations/${org.id}`)
                    }
                    className="flex-1"
                  >
                    <Edit className="mr-1 h-3 w-3" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant={org.isActive ? "outline" : "default"}
                    onClick={() => handleToggleActive(org)}
                  >
                    {org.isActive ? (
                      <PowerOff className="h-3 w-3" />
                    ) : (
                      <Power className="h-3 w-3" />
                    )}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(org)}
                  >
                    <Trash2 className="h-3 w-3" />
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
