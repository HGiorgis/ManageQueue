import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { superAdminApi } from "@/services/api";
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
  Building2,
  LogIn,
  ArrowLeft,
  Eye,
  EyeOff,
  Shield,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

export default function SuperAdminLogin() {
  const [email, setEmail] = useState("superadmin@roha.com");
  const [password, setPassword] = useState("superadmin123");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await superAdminApi.login(email, password);
      if (result.success) {
        login({
          id: "super-admin",
          email,
          role: "super-admin",
          name: "Super Admin",
        });
        toast.success("Login successful!");
        navigate("/super-admin/dashboard");
      } else {
        toast.error(result.message || "Login failed");
      }
    } catch (error) {
      toast.error("An error occurred during login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-100/40 rounded-full blur-3xl"></div>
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
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20 mx-auto">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <Sparkles className="h-5 w-5 text-blue-300 absolute -top-1 -right-1" />
            </div>
            <h1 className="text-4xl font-black bg-gradient-to-br from-slate-900 to-slate-700 bg-clip-text text-transparent mb-3">
              Super Admin Portal
            </h1>
            <p className="text-slate-600 text-lg">
              Platform administration and management
            </p>
          </div>

          {/* Login Card */}
          <Card className="group relative bg-white/80 backdrop-blur-sm border border-slate-200 shadow-2xl shadow-slate-500/10 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
            {/* Accent Border */}
            <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-lg"></div>

            <CardHeader className="text-center pb-4 pt-8">
              <CardTitle className="text-2xl font-bold text-slate-900">
                Super Admin Login
              </CardTitle>
              <CardDescription className="text-slate-600 text-base">
                Access the platform administration panel
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleLogin} className="space-y-5">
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
                    placeholder="superadmin@roha.com"
                    required
                    className="h-12 border-2 border-slate-200 focus:border-blue-500 transition-colors bg-white/50"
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
                      className="h-12 border-2 border-slate-200 focus:border-blue-500 transition-colors bg-white/50 pr-12"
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
                  {loading ? "Signing In..." : "Access Admin Panel"}
                </Button>
              </form>

              {/* Demo Info */}
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <p className="text-sm text-blue-700 text-center font-medium">
                  <strong>Demo Credentials:</strong>
                  <br />
                  superadmin@roha.com / superadmin123
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
