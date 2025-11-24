import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { tenantApi } from "@/services/api";
import { Ticket } from "@/types";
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
  Building2,
  ArrowLeft,
  Clock,
  User,
  CheckCircle,
  XCircle,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";

export default function TicketView() {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!ticketId) {
      navigate("/");
      return;
    }
    loadTicket();

    const interval = setInterval(loadTicket, 3000);
    return () => clearInterval(interval);
  }, [ticketId, navigate]);

  const loadTicket = async () => {
    if (!ticketId) return;
    try {
      const data = await tenantApi.getTicket(ticketId);
      setTicket(data);
    } catch (error) {
      // Silent fail for polling
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your ticket...</p>
        </div>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden flex items-center justify-center p-4">
        <Card className="max-w-md w-full bg-white/80 backdrop-blur-sm border border-slate-200 text-center">
          <CardContent className="pt-8">
            <div className="relative inline-block mb-6">
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg shadow-red-500/20 mx-auto">
                <XCircle className="h-8 w-8 text-white" />
              </div>
              <Sparkles className="h-5 w-5 text-red-300 absolute -top-1 -right-1" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Ticket Not Found
            </h3>
            <p className="text-slate-600 mb-6">
              The requested ticket could not be found or may have been
              completed.
            </p>
            <Button
              onClick={() => navigate("/")}
              className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl"
            >
              Return to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getStatusConfig = (status: string) => {
    const configs = {
      waiting: {
        icon: Clock,
        title: "Please Wait",
        description: "Your turn will come soon",
        color: "from-amber-500 to-orange-500",
        bgColor: "bg-amber-50",
        borderColor: "border-amber-200",
      },
      serving: {
        icon: User,
        title: "You're Being Served!",
        description: "Please proceed to the counter",
        color: "from-emerald-500 to-green-500",
        bgColor: "bg-emerald-50",
        borderColor: "border-emerald-200",
      },
      completed: {
        icon: CheckCircle,
        title: "Service Completed",
        description: "Thank you for your visit!",
        color: "from-blue-500 to-cyan-500",
        bgColor: "bg-blue-50",
        borderColor: "border-blue-200",
      },
      declined: {
        icon: XCircle,
        title: "Ticket Declined",
        description: "Please contact staff for assistance",
        color: "from-red-500 to-pink-500",
        bgColor: "bg-red-50",
        borderColor: "border-red-200",
      },
    };
    return configs[status as keyof typeof configs] || configs.waiting;
  };

  const statusConfig = getStatusConfig(ticket.status);

  const getStatusIconColor = (status: string) => {
    const colors = {
      waiting: "text-amber-500",
      serving: "text-emerald-500",
      completed: "text-green-500",
      declined: "text-red-500",
    };
    return colors[status as keyof typeof colors] || "text-slate-500";
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden p-4">
      <div className="container mx-auto max-w-2xl py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="hover:bg-white/50 backdrop-blur-sm border border-slate-200"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-slate-200 backdrop-blur-sm">
            <Building2 className="h-4 w-4 text-blue-500" />
            <span className="text-sm font-medium text-slate-700">
              Your Ticket
            </span>
          </div>
        </div>

        {/* Main Ticket Card */}
        <Card className="group relative bg-white/80 backdrop-blur-sm border border-slate-200 shadow-2xl shadow-slate-500/10 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
          {/* Accent Border */}
          <div
            className={`absolute top-0 left-8 right-8 h-1 bg-gradient-to-r ${statusConfig.color} rounded-t-lg`}
          ></div>

          <CardHeader className="text-center pb-4 pt-8">
            <div className="relative inline-block mb-6">
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-blue-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-blue-500/20 mx-auto">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <Sparkles className="h-5 w-5 text-blue-300 absolute -top-1 -right-1" />
            </div>

            <div className="mb-6">
              <p className="text-7xl font-black bg-gradient-to-br from-slate-900 to-slate-700 bg-clip-text text-transparent mb-4 font-mono tracking-tight">
                {ticket.number}
              </p>
              <StatusBadge status={ticket.status} />
            </div>

            <CardTitle className="text-2xl font-bold text-slate-900">
              {ticket.serviceName}
            </CardTitle>
            {ticket.customerName && (
              <CardDescription className="text-lg text-slate-600">
                {ticket.customerName}
              </CardDescription>
            )}
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Ticket Information */}
            <div className="grid grid-cols-2 gap-4 p-6 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-center">
                <p className="text-sm text-slate-600 mb-2">Status</p>
                <p className="font-semibold text-slate-900 capitalize">
                  {ticket.status}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-600 mb-2">Created</p>
                <p className="font-semibold text-slate-900">
                  {new Date(ticket.createdAt).toLocaleTimeString()}
                </p>
              </div>
              {ticket.staffName && (
                <div className="col-span-2 text-center pt-4 border-t border-slate-200">
                  <p className="text-sm text-slate-600 mb-2">Being Served By</p>
                  <p className="font-semibold text-slate-900">
                    {ticket.staffName}
                  </p>
                </div>
              )}
            </div>

            {/* Status Message */}
            <div
              className={`rounded-xl border ${statusConfig.borderColor} ${statusConfig.bgColor} p-6 text-center`}
            >
              <statusConfig.icon
                className={`h-12 w-12 mx-auto mb-4 ${getStatusIconColor(
                  ticket.status
                )}`}
              />
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {statusConfig.title}
              </h3>
              <p className="text-slate-700">{statusConfig.description}</p>
              {ticket.status === "serving" && ticket.staffName && (
                <p className="text-sm text-slate-600 mt-2">
                  Please proceed to <strong>{ticket.staffName}</strong>
                </p>
              )}
            </div>
            {/* Additional Info */}
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-semibold text-blue-900">
                  Important Information
                </span>
              </div>
              <p className="text-sm text-blue-700">
                {ticket.status === "waiting"
                  ? "Please wait in the designated area. Your ticket number will be called when it's your turn."
                  : ticket.status === "serving"
                  ? "Please have your documents ready and proceed to the counter immediately."
                  : ticket.status === "completed"
                  ? "We hope you had a great experience. Please provide your feedback if possible."
                  : "If you need further assistance, please approach our staff at the information desk."}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/80 border border-slate-200 backdrop-blur-sm shadow-lg shadow-slate-500/5">
            <Sparkles className="h-4 w-4 text-blue-500" />
            <p className="text-sm text-slate-600 font-medium">
              Powered by Roha QMS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
