import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useTenant } from "@/contexts/TenantContext";
import { tenantApi } from "@/services/api";
import { Service, Ticket, CustomerRequest } from "@/types";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/StatusBadge";
import {
  TicketPlus,
  Users,
  Clock,
  User,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function OperatorPage() {
  const { user } = useAuth();
  const { currentOrg } = useTenant();
  const { toast } = useToast();
  const [services, setServices] = useState<Service[]>([]);
  const [recentTickets, setRecentTickets] = useState<Ticket[]>([]);
  const [customerRequests, setCustomerRequests] = useState<CustomerRequest[]>(
    []
  );
  const [selectedService, setSelectedService] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [isCreating, setIsCreating] = useState(false);
  const [processingRequestId, setProcessingRequestId] = useState<string | null>(
    null
  );

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, [currentOrg]);

  const loadData = async () => {
    if (!currentOrg) return;

    try {
      const [servicesData, ticketsData, requestsData] = await Promise.all([
        tenantApi.getServices(currentOrg.id),
        tenantApi.getTickets(currentOrg.id),
        tenantApi.getCustomerRequests(currentOrg.id, "pending"),
      ]);
      setServices(servicesData);
      setRecentTickets(ticketsData.slice(-10).reverse());
      setCustomerRequests(requestsData);
    } catch (error) {
      console.error("Failed to load data:", error);
    }
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentOrg || !selectedService || !customerName.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setIsCreating(true);
    try {
      await tenantApi.createTicket({
        orgId: currentOrg.id,
        serviceId: selectedService,
        customerName: customerName.trim(),
      });

      toast({
        title: "Success",
        description: "Ticket created successfully",
      });

      setSelectedService("");
      setCustomerName("");
      loadData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create ticket",
        variant: "destructive",
      });
    } finally {
      setIsCreating(false);
    }
  };

  const handleProcessRequest = async (
    request: CustomerRequest,
    serviceId: string
  ) => {
    if (!currentOrg) return;

    setProcessingRequestId(request.id);
    try {
      await tenantApi.createTicket({
        orgId: currentOrg.id,
        serviceId: serviceId,
        customerName: request.customerName,
      });

      await tenantApi.updateCustomerRequest(request.id, {
        status: "completed",
        processedBy: user?.name,
      });

      toast({
        title: "Request Processed",
        description: `Ticket created for ${request.customerName}`,
      });

      loadData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to process request",
        variant: "destructive",
      });
    } finally {
      setProcessingRequestId(null);
    }
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Operator Desk"
        description="Process customer requests and create service tickets efficiently"
        backButton
      />

      <Tabs defaultValue="requests" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 max-w-md bg-white/50 backdrop-blur-sm border border-slate-200 p-1 rounded-xl">
          <TabsTrigger
            value="requests"
            className="relative data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:border data-[state=active]:border-slate-200 rounded-lg transition-all duration-200"
          >
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Customer Requests
              {customerRequests.length > 0 && (
                <Badge
                  className="ml-2 animate-pulse bg-red-500 text-white border-red-600"
                  variant="default"
                >
                  {customerRequests.length}
                </Badge>
              )}
            </div>
          </TabsTrigger>
          <TabsTrigger
            value="create"
            className="data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:border data-[state=active]:border-slate-200 rounded-lg transition-all duration-200"
          >
            <div className="flex items-center gap-2">
              <TicketPlus className="h-4 w-4" />
              Create Ticket
            </div>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="requests" className="space-y-6 animate-fade-in">
          <Card className="bg-white/80 backdrop-blur-sm border border-slate-200 shadow-lg shadow-slate-500/10">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-2xl font-bold text-slate-900">
                <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                Pending Customer Requests
              </CardTitle>
              <CardDescription className="text-slate-600 text-lg">
                Process customer requests by assigning them to appropriate
                services
              </CardDescription>
            </CardHeader>
            <CardContent>
              {customerRequests.length === 0 ? (
                <div className="text-center py-16">
                  <div className="relative inline-block mb-6">
                    <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-slate-400 to-slate-500 flex items-center justify-center shadow-lg shadow-slate-500/20 mx-auto">
                      <Clock className="h-8 w-8 text-white" />
                    </div>
                    <Sparkles className="h-5 w-5 text-slate-300 absolute -top-1 -right-1" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    No Pending Requests
                  </h3>
                  <p className="text-slate-600 mb-2">
                    All customer requests have been processed.
                  </p>
                  <p className="text-sm text-slate-500">
                    New requests will appear here automatically.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {customerRequests.map((request) => (
                    <Card
                      key={request.id}
                      className="group relative bg-white border border-slate-200 hover:border-slate-300 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg"
                    >
                      {/* Accent Border */}
                      <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-lg"></div>

                      <CardHeader className="pb-4 pt-8">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                <User className="h-5 w-5 text-blue-600" />
                              </div>
                              <div>
                                <CardTitle className="text-lg text-slate-900">
                                  {request.customerName}
                                </CardTitle>
                                <p className="text-sm text-slate-500">
                                  Requested{" "}
                                  {new Date(
                                    request.createdAt
                                  ).toLocaleTimeString()}
                                </p>
                              </div>
                            </div>
                            <CardDescription className="text-slate-600 text-base leading-relaxed bg-slate-50 rounded-lg p-4 border border-slate-200">
                              {request.requestReason}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-3">
                          {services.map((service) => (
                            <Button
                              key={service.id}
                              onClick={() =>
                                handleProcessRequest(request, service.id)
                              }
                              disabled={processingRequestId === request.id}
                              variant="outline"
                              className="group/btn border-slate-200 hover:border-slate-300 bg-white/50 backdrop-blur-sm"
                            >
                              Assign to {service.name}
                              <ArrowRight className="ml-2 h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
                            </Button>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="create" className="space-y-6 animate-fade-in">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Create Ticket Form */}
            <Card className="bg-white/80 backdrop-blur-sm border border-slate-200 shadow-lg shadow-slate-500/10">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-2xl font-bold text-slate-900">
                  <div className="h-12 w-12 rounded-xl bg-emerald-50 flex items-center justify-center">
                    <TicketPlus className="h-6 w-6 text-emerald-600" />
                  </div>
                  Create New Ticket
                </CardTitle>
                <CardDescription className="text-slate-600 text-lg">
                  Manually create a ticket for walk-in customers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateTicket} className="space-y-6">
                  <div className="space-y-3">
                    <Label
                      htmlFor="service"
                      className="text-slate-700 font-semibold"
                    >
                      Service *
                    </Label>
                    <Select
                      value={selectedService}
                      onValueChange={setSelectedService}
                      disabled={isCreating}
                    >
                      <SelectTrigger
                        id="service"
                        className="h-12 border-2 border-slate-200 focus:border-emerald-500 transition-colors bg-white/50"
                      >
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((service) => (
                          <SelectItem
                            key={service.id}
                            value={service.id}
                            className="text-base"
                          >
                            {service.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label
                      htmlFor="customerName"
                      className="text-slate-700 font-semibold"
                    >
                      Customer Name (Optional)
                    </Label>
                    <Input
                      id="customerName"
                      placeholder="Enter customer name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      disabled={isCreating}
                      className="h-12 border-2 border-slate-200 focus:border-emerald-500 transition-colors bg-white/50"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isCreating || !selectedService}
                    className="w-full group/btn bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl h-12 text-base font-semibold"
                  >
                    {isCreating ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Creating Ticket...
                      </>
                    ) : (
                      <>
                        <TicketPlus className="mr-2 h-5 w-5 group-hover/btn:scale-110 transition-transform" />
                        Create Ticket
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Recent Tickets */}
            <Card className="bg-white/80 backdrop-blur-sm border border-slate-200 shadow-lg shadow-slate-500/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl font-bold text-slate-900">
                  <Clock className="h-5 w-5 text-slate-600" />
                  Recent Tickets
                </CardTitle>
                <CardDescription>Last 10 tickets created</CardDescription>
              </CardHeader>
              <CardContent>
                {recentTickets.length === 0 ? (
                  <div className="text-center py-8">
                    <TicketPlus className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">No tickets created yet</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {recentTickets.map((ticket) => (
                      <div
                        key={ticket.id}
                        className="flex items-center justify-between p-4 rounded-xl border border-slate-200 bg-white/50 hover:bg-slate-50/50 transition-all duration-300 hover:-translate-y-0.5"
                      >
                        <div className="flex items-center gap-10">
                          <div className="h-10 w-10 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center">
                            <span className="font-mono font-bold text-blue-600">
                              {ticket.number}
                            </span>
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">
                              {ticket.serviceName}
                            </p>
                            <p className="text-sm text-slate-600">
                              {ticket.customerName || "Anonymous"}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <StatusBadge status={ticket.status} />
                          <p className="text-xs text-slate-500 mt-1">
                            {new Date(ticket.createdAt).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
}
