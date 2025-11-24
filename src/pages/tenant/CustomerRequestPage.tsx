import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { tenantApi, superAdminApi } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  ClipboardList,
  ArrowLeft,
  User,
  MessageSquare,
  Sparkles,
  Building2,
} from "lucide-react";
import { Organization } from "@/types";

export default function CustomerRequestPage() {
  const { orgId } = useParams<{ orgId: string }>();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [requestReason, setRequestReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadOrganization();
  }, [orgId]);

  const loadOrganization = async () => {
    if (!orgId) return;
    try {
      const orgs = await superAdminApi.getOrganizations();
      const org = orgs.find((o) => o.id === orgId);
      if (org && org.isActive) {
        setOrganization(org);
      } else {
        toast({
          title: "Error",
          description: "Organization not found or inactive",
          variant: "destructive",
        });
        navigate("/");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load organization",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!organization) {
      toast({
        title: "Error",
        description: "Organization not found",
        variant: "destructive",
      });
      return;
    }

    if (!customerName.trim() || !requestReason.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await tenantApi.createCustomerRequest({
        orgId: organization.id,
        customerName: customerName.trim(),
        requestReason: requestReason.trim(),
      });

      toast({
        title: "Request Submitted Successfully!",
        description:
          "Your request has been sent to the operator desk. Please wait for assistance.",
      });

      setCustomerName("");
      setRequestReason("");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-pink-100/40 rounded-full blur-3xl"></div>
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

        <div className="max-w-2xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12 flex flex-col items-center">
            <div className="relative inline-block mb-6">
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/20 mx-auto">
                <ClipboardList className="h-8 w-8 text-white" />
              </div>
              <Sparkles className="h-5 w-5 text-purple-300 absolute -top-1 -right-1" />
            </div>

            {organization && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-slate-200 backdrop-blur-sm shadow-lg shadow-slate-500/5 mb-4">
                <Building2 className="h-4 w-4 text-purple-500" />
                <span className="text-sm font-medium text-slate-700">
                  {organization.name}
                </span>
              </div>
            )}

            <h1 className="text-4xl font-black bg-gradient-to-br from-slate-900 to-slate-700 bg-clip-text text-transparent mb-4">
              Request Service
            </h1>
            <p className="text-slate-600 text-lg max-w-md mx-auto">
              Submit your service request and our operator will assist you
              promptly
            </p>
          </div>

          {/* Request Form Card */}
          <Card className="group relative bg-white/80 backdrop-blur-sm border border-slate-200 shadow-2xl shadow-slate-500/10 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500">
            {/* Accent Border */}
            <div className="absolute top-0 left-8 right-8 h-1 bg-gradient-to-r from-purple-500 to-pink-600 rounded-t-lg"></div>

            <CardHeader className="text-center pb-4 pt-8">
              <CardTitle className="text-2xl font-bold text-slate-900">
                Customer Information
              </CardTitle>
              <CardDescription className="text-slate-600 text-base">
                Please provide your details and the reason for your visit
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div className="space-y-3">
                  <Label
                    htmlFor="customerName"
                    className="text-slate-700 font-semibold flex items-center gap-2"
                  >
                    <User className="h-4 w-4 text-purple-500" />
                    Full Name *
                  </Label>
                  <Input
                    id="customerName"
                    placeholder="Enter your full name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    disabled={isSubmitting}
                    required
                    className="h-12 border-2 border-slate-200 focus:border-purple-500 transition-colors bg-white/50"
                  />
                </div>

                {/* Reason Field */}
                <div className="space-y-3">
                  <Label
                    htmlFor="requestReason"
                    className="text-slate-700 font-semibold flex items-center gap-2"
                  >
                    <MessageSquare className="h-4 w-4 text-purple-500" />
                    Reason for Visit *
                  </Label>
                  <Textarea
                    id="requestReason"
                    placeholder="Please describe why you're here today and what service you need..."
                    value={requestReason}
                    onChange={(e) => setRequestReason(e.target.value)}
                    disabled={isSubmitting}
                    rows={5}
                    required
                    className="border-2 border-slate-200 focus:border-purple-500 transition-colors bg-white/50 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full group/btn bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-xl hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 h-12 text-base font-semibold"
                  disabled={isSubmitting}
                >
                  <ClipboardList className="h-5 w-5 mr-3" />
                  {isSubmitting
                    ? "Submitting Request..."
                    : "Submit Service Request"}
                </Button>
              </form>

              {/* Process Info */}
              <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                <h4 className="font-semibold text-purple-900 mb-3 flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  What happens next?
                </h4>
                <ol className="space-y-2 text-sm text-purple-700">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-purple-500 text-white flex items-center justify-center text-xs font-bold mt-0.5">
                      1
                    </span>
                    <span>Operator reviews your request</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-purple-500 text-white flex items-center justify-center text-xs font-bold mt-0.5">
                      2
                    </span>
                    <span>You'll be assigned to the appropriate service</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-purple-500 text-white flex items-center justify-center text-xs font-bold mt-0.5">
                      3
                    </span>
                    <span>Receive your ticket number and wait for service</span>
                  </li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
