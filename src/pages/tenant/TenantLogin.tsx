import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useTenant } from "@/contexts/TenantContext";
import { tenantApi, superAdminApi } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Building2,
  LogIn,
  ArrowLeft,
  Eye,
  EyeOff,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { Organization } from "@/types";

export default function TenantLogin() {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [selectedOrgId, setSelectedOrgId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, user } = useAuth();
  const { setCurrentOrg } = useTenant();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && user.role !== "super-admin") {
      navigate("/tenant/dashboard");
    }
    loadOrganizations();
  }, [user, navigate]);

  const loadOrganizations = async () => {
    try {
      const orgs = await superAdminApi.getOrganizations();
      const activeOrgs = orgs.filter((org) => org.isActive);
      setOrganizations(activeOrgs);
      if (activeOrgs.length > 0) {
        setSelectedOrgId(activeOrgs[0].id);
        setEmail(activeOrgs[0].adminEmail);
        setPassword(activeOrgs[0].adminPassword);
      }
    } catch (error) {
      toast.error("Failed to load organizations");
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrgId) {
      toast.error("Please select an organization");
      return;
    }
    setLoading(true);

    try {
      const result = await tenantApi.login(email, password, selectedOrgId);
      if (result.success && result.user) {
        login(result.user);
        const org = organizations.find((o) => o.id === selectedOrgId);
        if (org) {
          setCurrentOrg(org);
        }
        toast.success("Login successful!");
        navigate("/tenant/dashboard");
      } else {
        toast.error(result.message || "Login failed");
      }
    } catch (error) {
      toast.error("An error occurred during login");
    } finally {
      setLoading(false);
    }
  };

  const handleOrgChange = (orgId: string) => {
    setSelectedOrgId(orgId);
    const org = organizations.find((o) => o.id === orgId);
    if (org) {
      setEmail(org.adminEmail);
      setPassword(org.adminPassword);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-100/40 rounded-full blur-3xl"></div>
      </div>

      <div className="relative container mx-auto px-4 py-8">
        {/* Header */}
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-8 hover:bg-white/50 backdrop-blur-sm border border-slate-200"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>

        <div className="max-w-md mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-8">
            <div className="relative inline-block mb-6">
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 mx-auto">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <Sparkles className="h-5 w-5 text-emerald-300 absolute -top-1 -right-1" />
            </div>
            <h1 className="text-4xl font-black bg-gradient-to-br from-slate-900 to-slate-700 bg-clip-text text-transparent mb-3">
              Organization Portal
            </h1>
            <p className="text-slate-600 text-lg">
              Access your queue management system
            </p>
          </div>

          {/* Login Card */}
          <Card className="group relative bg-white/80 backdrop-blur-sm border border-slate-200 shadow-2xl shadow-slate-500/10 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500">
            {/* Accent Border */}
            <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-emerald-500 to-green-600 rounded-t-lg"></div>

            <CardHeader className="text-center pb-4 pt-8">
              <CardTitle className="text-2xl font-bold text-slate-900">
                Organization Login
              </CardTitle>
              <CardDescription className="text-slate-600 text-base">
                Sign in to manage your services and staff
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleLogin} className="space-y-5">
                {/* Organization Selection */}
                <div className="space-y-3">
                  <Label
                    htmlFor="organization"
                    className="text-slate-700 font-semibold"
                  >
                    Organization
                  </Label>
                  <Select value={selectedOrgId} onValueChange={handleOrgChange}>
                    <SelectTrigger className="h-12 border-2 border-slate-200 hover:border-emerald-300 transition-colors bg-white/50">
                      <SelectValue placeholder="Select organization" />
                    </SelectTrigger>
                    <SelectContent>
                      {organizations.map((org) => (
                        <SelectItem
                          key={org.id}
                          value={org.id}
                          className="text-base"
                        >
                          <div className="flex flex-col">
                            <span className="font-semibold">{org.name}</span>
                            <span className="text-sm text-slate-500">
                              {org.subdomain}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Email Field */}
                <div className="space-y-3">
                  <Label
                    htmlFor="email"
                    className="text-slate-700 font-semibold"
                  >
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="h-12 border-2 border-slate-200 focus:border-emerald-500 transition-colors bg-white/50"
                  />
                </div>

                {/* Password Field */}
                <div className="space-y-3">
                  <Label
                    htmlFor="password"
                    className="text-slate-700 font-semibold"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      required
                      className="h-12 border-2 border-slate-200 focus:border-emerald-500 transition-colors bg-white/50 pr-12"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-12 px-3 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-slate-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-slate-400" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Login Button */}
                <Button
                  type="submit"
                  className="w-full group/btn bg-slate-900 hover:bg-slate-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 h-12 text-base font-semibold"
                  disabled={loading}
                >
                  <LogIn className="h-5 w-5 mr-3" />
                  {loading ? "Signing In..." : "Sign In to Organization"}
                </Button>
              </form>

              {/* Demo Info */}
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <p className="text-sm text-slate-600 text-center">
                  <strong>Demo:</strong> Credentials auto-filled from selected
                  organization
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
