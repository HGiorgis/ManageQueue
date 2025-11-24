import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, AlertTriangle, ArrowLeft, Sparkles } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden flex items-center justify-center p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-100/40 rounded-full blur-3xl"></div>
      </div>

      <div className="relative text-center max-w-md mx-auto">
        {/* Icon */}
        <div className="relative inline-block mb-8">
          <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20 mx-auto">
            <AlertTriangle className="h-10 w-10 text-white" />
          </div>
          <Sparkles className="h-6 w-6 text-amber-300 absolute -top-2 -right-2" />
        </div>

        {/* Content */}
        <div className="space-y-6">
          <div>
            <h1 className="text-8xl font-black bg-gradient-to-br from-slate-900 to-slate-700 bg-clip-text text-transparent mb-4">
              404
            </h1>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              Page Not Found
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Oops! The page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          {/* Path Info */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-slate-200 shadow-lg shadow-slate-500/5">
            <p className="text-sm text-slate-500 font-mono break-all">
              Attempted path:{" "}
              <span className="text-slate-700">{location.pathname}</span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => navigate(-1)}
              variant="outline"
              className="flex items-center gap-2 h-12 px-6 border-2 border-slate-200 hover:border-slate-300 bg-white/50 backdrop-blur-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              Go Back
            </Button>
            <Button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 h-12 px-6 bg-slate-900 hover:bg-slate-800 text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Home className="h-4 w-4" />
              Return to Home
            </Button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-slate-200 backdrop-blur-sm shadow-lg shadow-slate-500/5">
            <Sparkles className="h-4 w-4 text-blue-500" />
            <p className="text-sm text-slate-600 font-medium">Roha QMS</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
