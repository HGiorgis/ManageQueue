import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  LucideIcon,
  ArrowLeft,
  ChevronLeft,
  Home,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
    icon?: LucideIcon;
    variant?: "default" | "outline" | "secondary" | "gradient";
  };
  backButton?: boolean;
  backUrl?: string;
  showHomeButton?: boolean;
  children?: ReactNode;
  badge?: string;
  breadcrumbs?: {
    label: string;
    href?: string;
  }[];
}

export const PageHeader = ({
  title,
  description,
  action,
  backButton = false,
  backUrl,
  showHomeButton = false,
  children,
  badge,
  breadcrumbs = [],
}: PageHeaderProps) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (backUrl) {
      navigate(backUrl);
    } else {
      navigate(-1);
    }
  };

  const handleHome = () => {
    navigate("/");
  };

  return (
    <div className="mb-8 animate-slide-up">
      {/* Breadcrumbs and Navigation */}
      <div className="flex items-center justify-between mb-6">
        {/* Left Side - Navigation */}
        <div className="flex items-center gap-3">
          {/* Back Button */}
          {backButton && (
            <Button
              variant="ghost"
              onClick={handleBack}
              className="group hover:bg-white/50 backdrop-blur-sm border border-slate-200 hover:border-slate-300 transition-all duration-200 h-9 px-3"
            >
              <ChevronLeft className="h-4 w-4 mr-1 group-hover:-translate-x-0.5 transition-transform" />
              Back
            </Button>
          )}

          {/* Home Button */}
          {showHomeButton && (
            <Button
              variant="ghost"
              onClick={handleHome}
              className="hover:bg-white/50 backdrop-blur-sm border border-slate-200 hover:border-slate-300 transition-all duration-200 h-9 px-3"
            >
              <Home className="h-4 w-4 mr-2" />
              Home
            </Button>
          )}

          {/* Breadcrumbs */}
          {breadcrumbs.length > 0 && (
            <div className="flex items-center gap-2 text-sm text-slate-500">
              {breadcrumbs.map((crumb, index) => (
                <div key={index} className="flex items-center gap-2">
                  {index > 0 && <span className="text-slate-300">/</span>}
                  {crumb.href ? (
                    <button
                      onClick={() => navigate(crumb.href!)}
                      className="hover:text-slate-700 transition-colors duration-200"
                    >
                      {crumb.label}
                    </button>
                  ) : (
                    <span className="text-slate-700 font-medium">
                      {crumb.label}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side - Optional Action */}
        {action && (
          <Button
            onClick={action.onClick}
            variant={action.variant || "default"}
            className={`
              group/btn h-9 px-4 text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-300
              ${
                action.variant === "default"
                  ? "bg-slate-900 hover:bg-slate-800 text-white"
                  : action.variant === "outline"
                  ? "border border-slate-200 hover:border-slate-300 bg-white/50 backdrop-blur-sm text-slate-700 hover:text-slate-900"
                  : action.variant === "secondary"
                  ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                  : action.variant === "gradient"
                  ? "bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl"
                  : ""
              }
            `}
          >
            {action.icon && (
              <action.icon className="h-4 w-4 mr-2 group-hover/btn:scale-110 transition-transform" />
            )}
            {action.label}
          </Button>
        )}
      </div>

      {/* Main Header Content */}
      <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-slate-200 p-8 shadow-lg shadow-slate-500/5">
        {/* Badge */}
        {badge && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 mb-4">
            <Sparkles className="h-3 w-3 text-blue-500" />
            <span className="text-sm font-medium text-blue-700">{badge}</span>
          </div>
        )}

        {/* Title and Description */}
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            {/* Accent Line */}
            <div className="h-16 w-1.5 bg-gradient-to-b from-blue-500 to-emerald-500 rounded-full flex-shrink-0 mt-1"></div>

            <div className="space-y-3 flex-1">
              <h1 className="text-4xl font-black bg-gradient-to-br from-slate-900 to-slate-700 bg-clip-text text-transparent leading-tight">
                {title}
              </h1>

              {description && (
                <p className="text-slate-600 text-lg leading-relaxed max-w-3xl">
                  {description}
                </p>
              )}
            </div>
          </div>

          {/* Children Content */}
          {children && (
            <div className="mt-6 pt-6 border-t border-slate-100">
              {children}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent mt-8"></div>
    </div>
  );
};
