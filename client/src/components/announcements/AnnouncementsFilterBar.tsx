'use client';

import { Search, Megaphone, Calendar, FileText } from "lucide-react";
import { useLanguage } from "@/lib/language";

interface AnnouncementsFilterBarProps {
  selectedCategory: string;
  searchQuery: string;
  onCategoryChange: (category: string) => void;
  onSearchChange: (query: string) => void;
}

export const AnnouncementsFilterBar = ({
  selectedCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
}: AnnouncementsFilterBarProps) => {
  const { t } = useLanguage();

  const categories = [
    {
      value: "all",
      label: { en: "All", gu: "બધું" },
      icon: Megaphone,
    },
    {
      value: "announcement",
      label: { en: "Announcements", gu: "જાહેરાતો" },
      icon: Megaphone,
    },
    {
      value: "event",
      label: { en: "Events", gu: "કાર્યક્રમો" },
      icon: Calendar,
    },
    {
      value: "circular",
      label: { en: "Circulars", gu: "પરિપત્રો" },
      icon: FileText,
    },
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
          placeholder={t("Search announcements...", "જાહેરાતો શોધો...")}
          className="w-full pl-11 pr-4 py-3 bg-white dark:bg-primary border border-accent/30 rounded-md text-sm text-foreground focus:ring-2 focus:ring-accent outline-none placeholder:text-muted-foreground"
        />
      </div>

      {/* Category Buttons */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const active = selectedCategory === cat.value;

          return (
            <button
              key={cat.value}
              onClick={() => onCategoryChange(cat.value)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                active
                  ? "bg-primary text-primary-foreground shadow-warm"
                  : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              <Icon className="h-4 w-4" />
              {t(cat.label.en, cat.label.gu)}
            </button>
          );
        })}
      </div>
    </div>
  );
};
