import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useTenant } from "@/contexts/TenantContext";
import { tenantApi } from "@/services/api";
import { Ticket } from "@/types";
import {
  Building2,
  MonitorPlay,
  Sparkles,
  Clock,
  Users,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function DisplayPage() {
  const { user } = useAuth();
  const { currentOrg } = useTenant();
  const navigate = useNavigate();
  const [currentTickets, setCurrentTickets] = useState<Ticket[]>([]);
  const [displayedTicket, setDisplayedTicket] = useState<Ticket | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!user || !currentOrg) {
      navigate("/tenant/login");
      return;
    }
    loadTickets();

    // Poll for updates every 2 seconds
    const interval = setInterval(loadTickets, 2000);
    const timeInterval = setInterval(() => setCurrentTime(new Date()), 1000);

    // Add keyboard event listeners
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        prevTicket();
      } else if (e.key === "ArrowRight") {
        nextTicket();
      }
    };

    window.addEventListener("keydown", handleKeyPress);

    return () => {
      clearInterval(interval);
      clearInterval(timeInterval);
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [user, currentOrg, navigate, currentTickets, currentIndex]);

  const loadTickets = async () => {
    if (!currentOrg) return;

    try {
      const allTickets = await tenantApi.getTickets(currentOrg.id);
      const serving = allTickets.filter((t) => t.status === "serving");
      setCurrentTickets(serving);

      // Only set initial displayed ticket if none is set
      if (!displayedTicket && serving.length > 0) {
        setDisplayedTicket(serving[0]);
        setCurrentIndex(0);
      } else if (
        displayedTicket &&
        !serving.find((t) => t.id === displayedTicket.id)
      ) {
        // If current displayed ticket is no longer serving, remove it
        setDisplayedTicket(null);
        setCurrentIndex(0);
      }
    } catch (error) {
      // Silent fail for polling
    }
  };

  const nextTicket = () => {
    if (currentTickets.length <= 1) return;
    const nextIndex = (currentIndex + 1) % currentTickets.length;
    setCurrentIndex(nextIndex);
    setDisplayedTicket(currentTickets[nextIndex]);
  };

  const prevTicket = () => {
    if (currentTickets.length <= 1) return;
    const prevIndex =
      (currentIndex - 1 + currentTickets.length) % currentTickets.length;
    setCurrentIndex(prevIndex);
    setDisplayedTicket(currentTickets[prevIndex]);
  };

  const selectTicket = (ticket: Ticket) => {
    const ticketIndex = currentTickets.findIndex((t) => t.id === ticket.id);
    if (ticketIndex !== -1) {
      setCurrentIndex(ticketIndex);
      setDisplayedTicket(ticket);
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

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 p-8 relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-100/20 rounded-full blur-3xl"></div>

        {/* Geometric Pattern */}
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(30deg,#000_12%,transparent_12.5%,transparent_87%,#000_87.5%,#000),linear-gradient(150deg,#000_12%,transparent_12.5%,transparent_87%,#000_87.5%,#000),linear-gradient(30deg,#000_12%,transparent_12.5%,transparent_87%,#000_87.5%,#000),linear-gradient(150deg,#000_12%,transparent_12.5%,transparent_87%,#000_87.5%,#000),linear-gradient(60deg,#000_25%,transparent_25.5%,transparent_75%,#000_75%,#000),linear-gradient(60deg,#000_25%,transparent_25.5%,transparent_75%,#000_75%,#000)] bg-[size:20px_35px]"></div>
      </div>

      {/* Header with Time */}
      <div className="relative mb-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <Sparkles className="h-3 w-3 text-white absolute -top-1 -right-1" />
            </div>
            <div className="text-left">
              <h1 className="text-3xl font-bold text-slate-900">
                {currentOrg?.name}
              </h1>
              <p className="text-slate-600 flex items-center gap-2 text-sm font-medium">
                <MonitorPlay className="h-4 w-4" />
                Queue Display
                {currentTickets.length > 0 && (
                  <Badge
                    variant="outline"
                    className="ml-2 bg-blue-50 text-blue-700 border-blue-200"
                  >
                    {currentTickets.length} Serving
                  </Badge>
                )}
              </p>
            </div>
          </div>

          {/* Time Display */}
          <div className="text-right">
            <div className="flex items-center gap-2 text-slate-600 mb-1 justify-end">
              <Clock className="h-4 w-4" />
              <span className="text-sm font-medium">Current Time</span>
            </div>
            <p className="text-2xl font-bold text-slate-900 font-mono">
              {formatTime(currentTime)}
            </p>
            <p className="text-sm text-slate-500">{formatDate(currentTime)}</p>
          </div>
        </div>
      </div>

      {/* Main Display */}
      {displayedTicket ? (
        <div className="relative max-w-6xl mx-auto">
          {/* Main Ticket Card */}
          <div className="relative bg-white rounded-3xl border-2 border-blue-300 shadow-2xl shadow-blue-500/20 p-12 mb-12">
            {/* Accent Border */}
            <div className="absolute top-0 left-8 right-8 h-2 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-t-3xl"></div>

            {/* Glow Effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/5 to-emerald-500/5"></div>

            <div className="relative z-10">
              <p className="text-center text-xl text-slate-500 mb-6 font-semibold tracking-wide uppercase">
                Now Serving
              </p>

              <div className="text-center mb-8">
                <p className="text-8xl font-black bg-gradient-to-br from-slate-900 to-blue-900 bg-clip-text text-transparent mb-6 font-mono tracking-tight">
                  {displayedTicket.number}
                </p>

                {displayedTicket.customerName && (
                  <div className="inline-flex items-center gap-3 bg-slate-50 rounded-2xl px-6 py-3 border border-slate-200">
                    <Users className="h-5 w-5 text-slate-400" />
                    <p className="text-2xl text-slate-700 font-medium">
                      {displayedTicket.customerName}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-center gap-8 text-xl">
                <div className="text-center">
                  <p className="text-slate-500 mb-3 font-medium">Service</p>
                  <Badge className="text-xl px-6 py-2 bg-blue-50 text-blue-700 border border-blue-200 font-semibold">
                    {displayedTicket.serviceName}
                  </Badge>
                </div>

                {displayedTicket.staffName && (
                  <div className="text-center">
                    <p className="text-slate-500 mb-3 font-medium">Counter</p>
                    <Badge className="text-xl px-6 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                      {displayedTicket.staffName}
                    </Badge>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Other Serving Tickets */}
          {currentTickets.length > 1 && (
            <div className="relative">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent flex-1"></div>
                <h2 className="text-xl font-semibold text-slate-700 px-4">
                  Also Serving ({currentTickets.length - 1})
                </h2>
                <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent flex-1"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentTickets
                  .filter((t) => t.id !== displayedTicket.id)
                  .slice(0, 6)
                  .map((ticket) => (
                    <div
                      key={ticket.id}
                      onClick={() => selectTicket(ticket)}
                      className="group relative bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-lg shadow-slate-500/5 hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-300/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                    >
                      {/* Hover accent */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/0 to-emerald-500/0 group-hover:from-blue-500/3 group-hover:to-emerald-500/3 transition-all duration-300"></div>

                      {/* Make Main Button */}
                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 bg-white/80 backdrop-blur-sm border border-slate-200"
                        >
                          <Maximize2 className="h-3 w-3" />
                        </Button>
                      </div>

                      <p className="text-3xl font-bold text-slate-900 mb-2 font-mono relative z-10">
                        {ticket.number}
                      </p>
                      <p className="text-sm text-slate-600 mb-1 relative z-10 font-medium">
                        {ticket.serviceName}
                      </p>
                      {ticket.staffName && (
                        <p className="text-xs text-slate-500 relative z-10">
                          {ticket.staffName}
                        </p>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="relative max-w-2xl mx-auto text-center py-32">
          <div className="relative inline-block mb-8">
            <div className="relative">
              <MonitorPlay className="h-24 w-24 mx-auto text-slate-300 relative z-10" />
              <div className="absolute inset-0 bg-slate-100 blur-xl rounded-full"></div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-3xl font-semibold text-slate-700">
              No tickets being served
            </p>
            <p className="text-lg text-slate-500 max-w-md mx-auto">
              The queue is currently empty. Please wait for the next customer to
              be called.
            </p>
          </div>

          {/* Animated Status Indicator */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="flex gap-1">
              <div className="h-2 w-2 bg-slate-400 rounded-full animate-bounce"></div>
              <div
                className="h-2 w-2 bg-slate-400 rounded-full animate-bounce"
                style={{ animationDelay: "0.1s" }}
              ></div>
              <div
                className="h-2 w-2 bg-slate-400 rounded-full animate-bounce"
                style={{ animationDelay: "0.2s" }}
              ></div>
            </div>
            <span className="text-sm text-slate-500 font-medium">
              Waiting for updates
            </span>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="relative mt-16 text-center">
        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/80 border border-slate-200 backdrop-blur-sm shadow-lg shadow-slate-500/5">
          <Sparkles className="h-4 w-4 text-blue-500" />
          <p className="text-sm text-slate-600 font-medium">
            Powered by Roha QMS
          </p>
        </div>
      </div>
    </div>
  );
}
