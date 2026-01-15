import { FileText, CheckCircle, Clock, Calendar, Users, Target } from "lucide-react";

interface MeetingsStatsProps {
  total: number;
  completed: number;
  pending: number;
  upcoming: number;
  attendance: string;
  decisions: number;
}

export const MeetingsStats = ({
  total,
  completed,
  pending,
  upcoming,
  attendance,
  decisions,
}: MeetingsStatsProps) => {
  const stats = [
    {
      label: "Total Reports",
      value: total,
      icon: FileText,
      bg: "bg-primary/10",
      iconColor: "text-primary",
    },
    {
      label: "Completed Meetings",
      value: completed,
      icon: CheckCircle,
      bg: "bg-green-500/10",
      iconColor: "text-green-500",
    },
    {
      label: "Minutes Pending",
      value: pending,
      icon: Clock,
      bg: "bg-orange-500/10",
      iconColor: "text-orange-500",
    },
    {
      label: "Upcoming Meetings",
      value: upcoming,
      icon: Calendar,
      bg: "bg-chart-3/10",
      iconColor: "text-chart-3",
    },
    {
      label: "Avg. Attendance",
      value: attendance,
      icon: Users,
      bg: "bg-blue-500/10",
      iconColor: "text-blue-500",
    },
    {
      label: "Total Decisions",
      value: decisions,
      icon: Target,
      bg: "bg-purple-500/10",
      iconColor: "text-purple-500",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="rounded-xl p-4 shadow-navy border border-accent/20 bg-primary-light/50 backdrop-blur-sm hover:shadow-golden transition-all"
          >
            <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center mb-3`}>
              <Icon className={`h-5 w-5 ${stat.iconColor}`} />
            </div>
            <p className="text-2xl font-headline font-bold text-foreground mb-1">
              {stat.value}
            </p>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-body font-bold">
              {stat.label}
            </p>
          </div>
        );
      })}
    </div>
  );
};
