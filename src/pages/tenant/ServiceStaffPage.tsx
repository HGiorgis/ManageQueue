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
import { Ticket, Service } from "@/types";
import {
  PhoneCall,
  CheckCircle,
  XCircle,
  Clock,
  User,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { StatusBadge } from "@/components/StatusBadge";

export default function ServiceStaffPage() {
  const { user } = useAuth();
  const { currentOrg } = useTenant();
  const navigate = useNavigate();
  const [service, setService] = useState<Service | null>(null);
  const [waitingTickets, setWaitingTickets] = useState<Ticket[]>([]);
  const [currentTicket, setCurrentTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !currentOrg || user.role !== "service-staff") {
      navigate("/tenant/dashboard");
      return;
    }
    loadData();

    const interval = setInterval(loadData, 3000);
    return () => clearInterval(interval);
  }, [user, currentOrg, navigate]);

  const loadData = async () => {
    if (!currentOrg || !user) return;

    try {
      const staffMember = await tenantApi.getStaffMember(user.id);
      if (!staffMember || !staffMember.serviceId) {
        toast.error("No service assigned to your account");
        return;
      }

      const serviceData = await tenantApi.getService(staffMember.serviceId);
      setService(serviceData);

      const allTickets = await tenantApi.getTickets(currentOrg.id, {
        serviceId: staffMember.serviceId,
      });

      const waiting = allTickets.filter((t) => t.status === "waiting");
      const serving = allTickets.find(
        (t) => t.status === "serving" && t.staffId === user.id
      );

      setWaitingTickets(waiting);
      setCurrentTicket(serving || null);
    } catch (error) {
      if (!service) {
        toast.error("Failed to load data");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCallNext = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const ticket = await tenantApi.callNextTicket(service!.id, user.id);
      if (ticket) {
        toast.success(`Called ticket: ${ticket.number}`);
        loadData();
      } else {
        toast.info("No waiting tickets");
      }
    } catch (error) {
      toast.error("Failed to call next ticket");
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async () => {
    if (!currentTicket) return;
    setLoading(true);
    try {
      await tenantApi.completeTicket(currentTicket.id);
      toast.success("Ticket completed successfully");
      loadData();
    } catch (error) {
      toast.error("Failed to complete ticket");
    } finally {
      setLoading(false);
    }
  };

  const handleDecline = async () => {
    if (!currentTicket) return;
    if (!confirm("Are you sure you want to decline this ticket?")) return;
    setLoading(true);
    try {
      await tenantApi.declineTicket(currentTicket.id);
      toast.success("Ticket declined");
      loadData();
    } catch (error) {
      toast.error("Failed to decline ticket");
    } finally {
      setLoading(false);
    }
  };

  if (loading && !service) {
    return (
      <DashboardLayout>
        <div className="text-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading service data...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (!service) {
    return (
      <DashboardLayout>
        <Card className="text-center py-16 bg-white/80 backdrop-blur-sm border border-slate-200 max-w-md mx-auto">
          <CardContent>
            <div className="relative inline-block mb-6">
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg shadow-red-500/20 mx-auto">
                <XCircle className="h-8 w-8 text-white" />
              </div>
              <Sparkles className="h-5 w-5 text-red-300 absolute -top-1 -right-1" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              No Service Assigned
            </h3>
            <p className="text-slate-600 mb-2">
              Your account is not assigned to any service.
            </p>
            <p className="text-sm text-slate-500">
              Please contact your administrator to get assigned to a service.
            </p>
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <PageHeader
        title="Service Counter"
        description="Manage your service queue and assist customers"
        backButton
      >
        <div className="flex items-center gap-3 mt-4">
          <Badge
            variant="secondary"
            className="text-base px-4 py-2 bg-emerald-50 text-emerald-700 border-emerald-200"
          >
            {service.name}
          </Badge>
          <Badge variant="outline" className="text-sm">
            {waitingTickets.length} waiting
          </Badge>
        </div>
      </PageHeader>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Current Ticket */}
        <Card
          className={`group relative bg-white/80 backdrop-blur-sm border ${
            currentTicket ? "border-emerald-300" : "border-slate-200"
          } hover:border-slate-300 transition-all duration-500 hover:-translate-y-1`}
        >
          {/* Accent Border */}
          <div
            className={`absolute top-0 left-6 right-6 h-1 ${
              currentTicket
                ? "bg-gradient-to-r from-emerald-500 to-green-600"
                : "bg-gradient-to-r from-blue-500 to-emerald-500"
            } rounded-t-lg`}
          ></div>

          <CardHeader className="pb-4 pt-8">
            <CardTitle className="flex items-center gap-3 text-xl font-bold text-slate-900">
              {currentTicket ? (
                <>
                  <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                    <User className="h-5 w-5 text-emerald-600" />
                  </div>
                  Serving Customer
                </>
              ) : (
                <>
                  <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center">
                    <PhoneCall className="h-5 w-5 text-blue-600" />
                  </div>
                  Ready for Next Customer
                </>
              )}
            </CardTitle>
            <CardDescription className="text-slate-600">
              {currentTicket
                ? "Currently assisting this customer"
                : "Call the next customer from the queue"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {currentTicket ? (
              <div className="space-y-6">
                <div className="text-center py-8 bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl border border-emerald-200">
                  <p className="text-6xl font-black bg-gradient-to-br from-slate-900 to-slate-700 bg-clip-text text-transparent mb-4 font-mono">
                    {currentTicket.number}
                  </p>
                  {currentTicket.customerName && (
                    <p className="text-xl text-slate-700 mb-3">
                      {currentTicket.customerName}
                    </p>
                  )}
                  <StatusBadge status={currentTicket.status} />
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={handleComplete}
                    className="flex-1 group/btn bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl"
                    disabled={loading}
                  >
                    <CheckCircle className="mr-2 h-4 w-4 group-hover/btn:scale-110 transition-transform" />
                    Complete Service
                  </Button>
                  <Button
                    onClick={handleDecline}
                    variant="destructive"
                    disabled={loading}
                    className="group/btn"
                  >
                    <XCircle className="mr-2 h-4 w-4 group-hover/btn:scale-110 transition-transform" />
                    Decline
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Button
                  onClick={handleCallNext}
                  size="lg"
                  disabled={loading || waitingTickets.length === 0}
                  className="group/btn bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white shadow-xl hover:shadow-2xl px-8 py-6 text-lg font-semibold"
                >
                  <PhoneCall className="mr-3 h-6 w-6 group-hover/btn:scale-110 transition-transform" />
                  Call Next Customer
                  <Badge
                    variant="secondary"
                    className="ml-3 bg-white/20 text-white border-white/30"
                  >
                    {waitingTickets.length}
                  </Badge>
                </Button>
                {waitingTickets.length === 0 && (
                  <p className="text-slate-500 mt-4">
                    No customers waiting in queue
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Waiting Queue */}
        <Card className="group relative bg-white/80 backdrop-blur-sm border border-slate-200 hover:border-slate-300 transition-all duration-500 hover:-translate-y-1">
          {/* Accent Border */}
          <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-amber-500 to-orange-600 rounded-t-lg"></div>

          <CardHeader className="pb-4 pt-8">
            <CardTitle className="flex items-center gap-3 text-xl font-bold text-slate-900">
              <div className="h-10 w-10 rounded-xl bg-amber-50 flex items-center justify-center">
                <Clock className="h-5 w-5 text-amber-600" />
              </div>
              Waiting Queue
              <Badge
                variant="outline"
                className="bg-amber-50 text-amber-700 border-amber-200"
              >
                {waitingTickets.length}
              </Badge>
            </CardTitle>
            <CardDescription className="text-slate-600">
              Customers waiting to be served
            </CardDescription>
          </CardHeader>
          <CardContent>
            {waitingTickets.length === 0 ? (
              <div className="text-center py-12">
                <Clock className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">No customers waiting</p>
                <p className="text-sm text-slate-400 mt-2">
                  Customers will appear here when they join the queue
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {waitingTickets.map((ticket, index) => (
                  <div
                    key={ticket.id}
                    className="flex items-center justify-between p-4 rounded-xl border border-slate-200 bg-white/50 hover:bg-slate-50/50 transition-all duration-300 group/item hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center group-hover/item:scale-110 transition-transform">
                        <span className="text-sm font-bold text-blue-600">
                          #{index + 1}
                        </span>
                      </div>
                      <div>
                        <p className="font-mono font-bold text-slate-900 text-lg">
                          {ticket.number}
                        </p>
                        {ticket.customerName && (
                          <p className="text-sm text-slate-600">
                            {ticket.customerName}
                          </p>
                        )}
                      </div>
                    </div>
                    <StatusBadge status={ticket.status} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
