import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Shield,
  Building2,
  Users,
  ClipboardList,
  BarChart3,
  Ticket,
  ArrowRight,
  CheckCircle,
  Play,
  Star,
  Sparkles,
  Clock,
  UserCheck,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { superAdminApi } from "@/services/api";
import { Organization } from "@/types";

export default function Index() {
  const navigate = useNavigate();
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [selectedOrgId, setSelectedOrgId] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    loadOrganizations();
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const loadOrganizations = async () => {
    try {
      const orgs = await superAdminApi.getOrganizations();
      const activeOrgs = orgs.filter((org) => org.isActive);
      setOrganizations(activeOrgs);
      if (activeOrgs.length > 0) {
        setSelectedOrgId(activeOrgs[0].id);
      }
    } catch (error) {
      console.error("Failed to load organizations");
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour12: true,
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-100/40 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-100/30 rounded-full blur-3xl"></div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(90deg,#000_1px,transparent_1px),linear-gradient(180deg,#000_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]"></div>
      </div>

      <div className="relative container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-16 pt-8">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Ticket className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">Roha QMS</span>
          </div>

          {/* Live Time */}
          <div className="flex items-center gap-2 px-4 py-2 bg-white/80 rounded-full border border-slate-200 backdrop-blur-sm shadow-lg shadow-slate-500/5">
            <Clock className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700 font-mono">
              {formatTime(currentTime)}
            </span>
          </div>
        </div>

        {/* Hero Section */}
        <div className="text-center mb-20 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-slate-200 backdrop-blur-sm shadow-lg shadow-slate-500/5 mb-8">
            <Sparkles className="h-4 w-4 text-blue-500" />
            <span className="text-sm font-medium text-slate-700">
              Multi-tenant Queue Management Platform
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight">
            <span className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent">
              Queue Management
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              Reimagined
            </span>
          </h1>

          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            Streamline your service operations with our intelligent multi-tenant
            queue management platform designed for modern businesses.
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 text-sm text-slate-500 mb-12">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span>Real-time Updates</span>
            </div>
            <div className="flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-blue-500" />
              <span>Multi-tenant Architecture</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-amber-500" />
              <span>Enterprise Ready</span>
            </div>
          </div>
        </div>

        {/* Main Cards Grid */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          {/* Super Admin Card */}
          <Card className="group relative bg-white/80 backdrop-blur-sm border border-slate-200 shadow-2xl shadow-slate-500/10 hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-300/50 transition-all duration-500 hover:-translate-y-2">
            {/* Accent Border */}
            <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-t-lg"></div>

            <CardHeader className="text-center pb-4 pt-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 mb-6 mx-auto shadow-lg shadow-blue-500/30 group-hover:shadow-xl group-hover:shadow-blue-500/40 transition-all duration-300">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-3xl font-bold text-slate-900 mb-3">
                Super Admin
              </CardTitle>
              <CardDescription className="text-lg text-slate-600">
                Manage organizations and configure the entire platform
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <Building2 className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  <span>Create and manage organizations</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <BarChart3 className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  <span>Platform-wide analytics</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <Users className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  <span>System administration</span>
                </div>
              </div>
              <Button
                onClick={() => navigate("/super-admin/login")}
                className="w-full group/btn bg-slate-900 hover:bg-slate-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 h-12 text-base font-semibold"
              >
                Access Super Admin
                <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          {/* Organization Card */}
          <Card className="group relative bg-white/80 backdrop-blur-sm border border-slate-200 shadow-2xl shadow-slate-500/10 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-emerald-300/50 transition-all duration-500 hover:-translate-y-2">
            {/* Accent Border */}
            <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-emerald-500 to-green-600 rounded-t-lg"></div>

            <CardHeader className="text-center pb-4 pt-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 mb-6 mx-auto shadow-lg shadow-emerald-500/30 group-hover:shadow-xl group-hover:shadow-emerald-500/40 transition-all duration-300">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-3xl font-bold text-slate-900 mb-3">
                Organization
              </CardTitle>
              <CardDescription className="text-lg text-slate-600">
                Manage your organization's queue system and staff
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <Users className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                  <span>Manage services and staff</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <Ticket className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                  <span>Queue and ticket management</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <BarChart3 className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                  <span>Performance insights</span>
                </div>
              </div>
              <Button
                onClick={() => navigate("/tenant/login")}
                className="w-full group/btn bg-slate-900 hover:bg-slate-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 h-12 text-base font-semibold"
              >
                Organization Login
                <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Customer Section */}
        <div className="max-w-4xl mx-auto mb-20">
          <Card className="group relative bg-white/80 backdrop-blur-sm border border-slate-200 shadow-2xl shadow-slate-500/10 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500">
            {/* Accent Border */}
            <div className="absolute top-0 left-8 right-8 h-1 bg-gradient-to-r from-purple-500 to-pink-600 rounded-t-lg"></div>

            <CardHeader className="text-center pb-4 pt-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 mb-6 mx-auto shadow-lg shadow-purple-500/30 group-hover:shadow-xl group-hover:shadow-purple-500/40 transition-all duration-300">
                <ClipboardList className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-3xl font-bold text-slate-900 mb-2">
                Need Service?
              </CardTitle>
              <CardDescription className="text-lg text-slate-600">
                Submit a service request and get your ticket instantly
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* How it works */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100">
                <h3 className="font-bold text-xl text-slate-900 mb-6 text-center">
                  How it works:
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    {
                      step: 1,
                      text: "Submit your request with name and reason for visit",
                    },
                    {
                      step: 2,
                      text: "Operator reviews and assigns to appropriate service",
                    },
                    {
                      step: 3,
                      text: "Receive ticket number and wait for your turn",
                    },
                  ].map((item) => (
                    <div key={item.step} className="text-center group/item">
                      <div className="w-12 h-12 rounded-full bg-white border-2 border-purple-200 flex items-center justify-center mx-auto mb-4 group-hover/item:border-purple-300 transition-colors shadow-lg shadow-purple-500/10">
                        <span className="font-bold text-purple-600">
                          {item.step}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Organization Selection */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Play className="h-5 w-5 text-purple-500" />
                  <label className="text-lg font-semibold text-slate-900">
                    Select Organization
                  </label>
                </div>
                <Select value={selectedOrgId} onValueChange={setSelectedOrgId}>
                  <SelectTrigger className="h-14 text-base border-2 border-slate-200 hover:border-purple-300 transition-colors bg-white/50">
                    <SelectValue placeholder="Choose an organization" />
                  </SelectTrigger>
                  <SelectContent>
                    {organizations.map((org) => (
                      <SelectItem
                        key={org.id}
                        value={org.id}
                        className="text-base"
                      >
                        {org.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={() =>
                  navigate(`/tenant/${selectedOrgId}/customer-request`)
                }
                className="w-full group/btn bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-xl hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 h-14 text-base font-semibold"
                disabled={!selectedOrgId}
              >
                <ClipboardList className="h-5 w-5 mr-3" />
                Request Service Now
                <ArrowRight className="h-5 w-5 ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/80 border border-slate-200 backdrop-blur-sm shadow-lg shadow-slate-500/5">
            <Sparkles className="h-4 w-4 text-blue-500" />
            <p className="text-sm text-slate-600 font-medium">
              Powered by Roha Systems • Multi-tenant queue management solution
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
