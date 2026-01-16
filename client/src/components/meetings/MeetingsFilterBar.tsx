import { Search, Filter, Calendar, MapPin, Tag, Activity } from "lucide-react";
import { useLanguage } from "@/lib/language";

interface MeetingsFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filters: {
    year: string;
    venue: string;
    type: string;
    status: string;
  };
  onFilterChange: (name: string, value: string) => void;
  venues: string[];
  years: string[];
}

export const MeetingsFilterBar = ({
  searchQuery,
  onSearchChange,
  filters,
  onFilterChange,
  venues,
  years,
}: MeetingsFilterBarProps) => {
  const { t } = useLanguage();
  const types = [
    { value: "all", en: "All Types", gu: "બધી પ્રકારની બેઠકો" },
    { value: "general", en: "General", gu: "સામાન્ય" },
    { value: "executive", en: "Executive", gu: "કારોબારી" },
    { value: "education", en: "Education", gu: "શિક્ષણ" },
    { value: "healthcare", en: "Healthcare", gu: "આરોગ્ય" },
    { value: "settlement", en: "Settlement", gu: "સુલેહ-સમાધાન" },
  ];

  const statuses = [
    { value: "all", en: "All Statuses", gu: "બધી સ્થિતિઓ" },
    { value: "completed", en: "Completed", gu: "પૂર્ણ થયેલ" },
    { value: "scheduled", en: "Scheduled", gu: "નક્કી કરેલ" },
    { value: "pending", en: "Pending", gu: "બાકી" },
    { value: "re-scheduled", en: "Re-Scheduled", gu: "ફરીથી નક્કી કરેલ" },
    { value: "cancelled", en: "Cancelled", gu: "રદ કરેલ" },
  ];

return (
    <div className="rounded-xl p-6 mb-10 shadow-navy border border-accent/20 bg-primary-light/50 backdrop-blur-sm">
      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-accent" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t("Search meeting reports...", "બેઠકોના અહેવાલ શોધો...")}
          className="w-full pl-11 pr-4 py-3 bg-white dark:bg-primary border border-accent/30 rounded-md text-sm text-foreground focus:ring-2 focus:ring-accent outline-none placeholder:text-muted-foreground"
        />
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Year Filter */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-foreground uppercase flex items-center gap-1.5">
            <Calendar className="h-3 w-3" />
            {t("Year", "વર્ષ")}
          </label>
          <select
            value={filters.year}
            onChange={(e) => onFilterChange("year", e.target.value)}
            className="w-full bg-white dark:bg-primary border border-accent/30 rounded-md px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent transition-all"
          >
            <option value="all">
              {t("All Years", "બધા વર્ષો")}
            </option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Venue Filter */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-foreground uppercase flex items-center gap-1.5">
            <MapPin className="h-3 w-3" />
            {t("Venue", "સ્થળ")}
          </label>
          <select
            value={filters.venue}
            onChange={(e) => onFilterChange("venue", e.target.value)}
            className="w-full bg-white dark:bg-primary border border-accent/30 rounded-md px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent transition-all"
          >
            <option value="all">
              {t("All Venues", "બધા સ્થળો")}
            </option>
            {venues.map((venue) => (
              <option key={venue} value={venue}>
                {venue}
              </option>
            ))}
          </select>
        </div>

        {/* Type Filter */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-foreground uppercase flex items-center gap-1.5">
            <Tag className="h-3 w-3" />
            {t("Meeting Type", "બેઠકનો પ્રકાર")}
          </label>
          <select
            value={filters.type}
            onChange={(e) => onFilterChange("type", e.target.value)}
            className="w-full bg-white dark:bg-primary border border-accent/30 rounded-md px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent transition-all"
          >
            {types.map((type) => (
              <option key={type.value} value={type.value}>
                {t(type.en, type.gu)}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-foreground uppercase flex items-center gap-1.5">
            <Activity className="h-3 w-3" />
            {t("Status", "સ્થિતિ")}
          </label>
          <select
            value={filters.status}
            onChange={(e) => onFilterChange("status", e.target.value)}
            className="w-full bg-white dark:bg-primary border border-accent/30 rounded-md px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent transition-all"
          >
            {statuses.map((status) => (
              <option key={status.value} value={status.value}>
                {t(status.en, status.gu)}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
