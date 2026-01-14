import { Megaphone, Calendar, FileText, Paperclip } from "lucide-react";

interface AnnouncementsStatsProps {
  total: number;
  events: number;
  circulars: number;
  attachments: number;
}

export const AnnouncementsStats = ({
  total,
  events,
  circulars,
  attachments,
}: AnnouncementsStatsProps) => {
  const stats = [
    {
      label: "Total Announcements",
      value: total,
      icon: Megaphone,
      bg: "bg-primary/10",
      iconColor: "text-primary",
    },
    {
      label: "Events",
      value: events,
      icon: Calendar,
      bg: "bg-chart-3/10",
      iconColor: "text-chart-3",
    },
    {
      label: "Circulars",
      value: circulars,
      icon: FileText,
      bg: "bg-accent/20",
      iconColor: "text-accent-foreground",
    },
    {
      label: "Attachments",
      value: attachments,
      icon: Paperclip,
      bg: "bg-primary/10",
      iconColor: "text-primary",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="rounded-xl p-6 shadow-navy border border-accent/20 bg-primary-light/50 backdrop-blur-sm hover:shadow-golden transition-all"
          >
            <div className={`w-12 h-12 ${stat.bg} rounded-lg flex items-center justify-center mb-3`}>
              <Icon className={`h-6 w-6 ${stat.iconColor}`} />
            </div>
            <p className="text-3xl font-headline font-bold text-foreground mb-1">
              {stat.value}
            </p>
            <p className="text-sm text-muted-foreground font-body">
              {stat.label}
            </p>
          </div>
        );
      })}
    </div>
  );
};
