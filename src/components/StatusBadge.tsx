import { Badge } from "@/components/ui/badge";
import { TicketStatus } from "@/types";
import { Clock, CheckCircle, XCircle, Play } from "lucide-react";

interface StatusBadgeProps {
  status: TicketStatus;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const config = {
    waiting: {
      label: "Waiting",
      icon: Clock,
      className: "bg-warning/10 text-warning border-warning/20",
    },
    serving: {
      label: "Serving",
      icon: Play,
      className: "bg-primary/10 text-primary border-primary/20",
    },
    completed: {
      label: "Completed",
      icon: CheckCircle,
      className: "bg-success/10 text-success border-success/20",
    },
    declined: {
      label: "Declined",
      icon: XCircle,
      className: "bg-destructive/10 text-destructive border-destructive/20",
    },
  };

  const { label, icon: Icon, className } = config[status];

  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {label}
    </Badge>
  );
};
