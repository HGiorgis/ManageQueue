import { useEffect } from "react";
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
import {
  Users,
  Briefcase,
  Ticket,
  MonitorPlay,
  UserPlus,
  ArrowRight,
  BarChart3,
  Clock,
  Sparkles,
  Building2,
} from "lucide-react";

export default function TenantDashboard() {
  const { user } = useAuth();
  const { currentOrg } = useTenant();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || !currentOrg || user.role === "super-admin") {
      navigate("/tenant/login");
    }
  }, [user, currentOrg, navigate]);

  const quickActions = [
    {
      title: "Manage Services",
      description: "Add and configure service types for your organization",
      icon: Briefcase,
      path: "/tenant/services",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      roles: ["admin"],
      badge: "Admin",
    },
    {
      title: "Manage Staff",
      description: "Add staff members and assign them to services",
      icon: Users,
      path: "/tenant/staff",
      color: "text-emerald-500",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
      roles: ["admin"],
      badge: "Admin",
    },
    {
      title: "Operator Desk",
      description: "Create and manage customer tickets",
      icon: UserPlus,
      path: "/tenant/queue/operator",
      color: "text-amber-500",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
      roles: ["admin", "operator"],
      badge: "Operator",
    },
    {
      title: "Service Counter",
      description: "Serve customers and manage your queue",
      icon: Ticket,
      path: "/tenant/queue/service-staff",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      roles: ["admin", "service-staff"],
      badge: "Staff",
    },
    {
      title: "Display Screen",
      description: "Public display for queue status and announcements",
      icon: MonitorPlay,
      path: "/tenant/queue/display",
      color: "text-slate-600",
      bgColor: "bg-slate-50",
      borderColor: "border-slate-200",
      roles: ["admin", "display", "operator", "service-staff"],
      badge: "Public",
    },
  ];

  const stats = [
    {
      label: "Active Services",
      value: "12",
      icon: Briefcase,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      change: "+2 this week",
    },
    {
      label: "Staff Members",
      value: "8",
      icon: Users,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      change: "+1 today",
    },
    {
      label: "Tickets Today",
      value: "24",
      icon: Ticket,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      change: "Active: 3",
    },
    {
      label: "Avg. Wait Time",
      value: "8 min",
      icon: Clock,
      color: "text-amber-600",
      bgColor: "bg-slate-50",
      change: "-2 min from yesterday",
    },
  ];

  const availableActions = quickActions.filter(
    (action) => user && action.roles.includes(user.role)
  );

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <DashboardLayout>
      <PageHeader
        title={`${getGreeting()}, ${user?.name || user?.email}!`}
        description={`Welcome to your ${currentOrg?.name} dashboard. Manage your queue and services efficiently.`}
        badge={`${user?.role?.replace("-", " ")}`}
      />

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card
            key={stat.label}
            className="group relative bg-white/80 backdrop-blur-sm border border-slate-200 hover:border-slate-300 transition-all duration-300 hover:-translate-y-1"
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-slate-900">
                    {stat.value}
                  </p>
                  <p className="text-sm text-slate-600 mt-1">{stat.label}</p>
                  <p className="text-xs text-slate-500 mt-2">{stat.change}</p>
                </div>
                <div
                  className={`h-12 w-12 rounded-xl ${stat.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                >
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Quick Actions</h2>
            <p className="text-slate-600 mt-1">
              Access frequently used features quickly
            </p>
          </div>
          <Badge variant="outline" className="text-slate-600">
            {availableActions.length} available
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableActions.map((action, index) => (
            <Card
              key={action.path}
              className={`group relative bg-white/80 backdrop-blur-sm border ${action.borderColor} hover:border-slate-300 cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-500/10`}
              onClick={() => navigate(action.path)}
            >
              {/* Accent Border */}
              <div
                className={`absolute top-0 left-6 right-6 h-1 bg-gradient-to-r ${action.color} rounded-t-lg`}
              ></div>

              <CardHeader className="pb-4 pt-8">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`h-12 w-12 rounded-xl ${action.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <action.icon className={`h-6 w-6 ${action.color}`} />
                  </div>
                  {action.badge && (
                    <Badge variant="secondary" className="text-xs">
                      {action.badge}
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-xl font-bold text-slate-900 group-hover:text-slate-800 transition-colors">
                  {action.title}
                </CardTitle>
                <CardDescription className="text-slate-600 leading-relaxed">
                  {action.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  className="w-full group/btn border-slate-200 hover:border-slate-300 bg-white/50 backdrop-blur-sm"
                >
                  Open
                  <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity / Quick Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <Card className="bg-white/80 backdrop-blur-sm border border-slate-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-slate-600" />
              Recent Activity
            </CardTitle>
            <CardDescription>
              Latest actions in your organization
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                action: "New ticket created",
                time: "2 min ago",
                by: "Operator",
              },
              {
                action: "Service completed",
                time: "5 min ago",
                by: "Service Staff",
              },
              { action: "Staff member added", time: "1 hour ago", by: "Admin" },
              {
                action: "Service configuration updated",
                time: "2 hours ago",
                by: "Admin",
              },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50/50 transition-colors"
              >
                <div className="h-2 w-2 bg-emerald-500 rounded-full flex-shrink-0"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">
                    {activity.action}
                  </p>
                  <p className="text-xs text-slate-500">
                    {activity.time} • by {activity.by}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Tips */}
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-600" />
              Quick Tips
            </CardTitle>
            <CardDescription>
              Get the most out of your queue system
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              "Use the operator desk to quickly create tickets for walk-in customers",
              "Assign staff to specific services for better queue management",
              "Monitor wait times and adjust staffing accordingly",
              "Use the display screen to keep customers informed",
            ].map((tip, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 rounded-lg bg-white/50 backdrop-blur-sm border border-blue-100"
              >
                <div className="h-5 w-5 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-blue-600">
                    {index + 1}
                  </span>
                </div>
                <p className="text-sm text-slate-700">{tip}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
