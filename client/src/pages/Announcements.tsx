import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Download,
  Megaphone,
  Users,
  Heart,
  BookOpen,
} from "lucide-react";
import { useLanguage } from "@/lib/language";
import { AnnouncementsStats } from "@/components/announcements/AnnouncementsStats";
import { AnnouncementsFilterBar } from "@/components/announcements/AnnouncementsFilterBar";

interface Announcement {
  id: string;
  title: string;
  date: string;
  category: "announcement" | "circular" | "event";
  description: string;
  hasAttachment: boolean;
  attachmentType?: "pdf" | "image";
  icon: typeof Megaphone;
}

const announcements: Announcement[] = [
  {
    id: "1",
    title: "Annual General Meeting 2026",
    date: "January 25, 2026",
    category: "event",
    description:
      "All community members are cordially invited to attend the Annual General Meeting to be held at Community Hall, Rajkot.",
    hasAttachment: true,
    attachmentType: "pdf",
    icon: Users,
  },
  {
    id: "2",
    title: "Scholarship Application Deadline Extended",
    date: "January 15, 2026",
    category: "announcement",
    description:
      "The deadline for SKSVS Education Scholarship 2026 has been extended.",
    hasAttachment: true,
    attachmentType: "pdf",
    icon: BookOpen,
  },
  {
    id: "3",
    title: "Community Health Camp - Free Check-ups",
    date: "January 10, 2026",
    category: "event",
    description:
      "Free health check-up camp for all community members.",
    hasAttachment: true,
    attachmentType: "image",
    icon: Heart,
  },
  {
    id: "4",
    title: "Updated Membership Guidelines",
    date: "January 5, 2026",
    category: "circular",
    description:
      "Updated guidelines for membership registration and renewal.",
    hasAttachment: true,
    attachmentType: "pdf",
    icon: Megaphone,
  },
  {
    id: "5",
    title: "Condolence - Late Haji Yusuf Bhai",
    date: "December 28, 2025",
    category: "announcement",
    description:
      "With deep sorrow, we inform the community about the passing.",
    hasAttachment: false,
    icon: Heart,
  },
];

const categoryColors = {
  announcement: "bg-primary/10 text-primary border-primary/20",
  circular: "bg-accent/20 text-accent-foreground border-accent/30",
  event: "bg-chart-3/10 text-chart-3 border-chart-3/20",
};

const categoryLabels = {
  announcement: "Announcement",
  circular: "Circular",
  event: "Event",
};

export default function Announcements() {
  const { t } = useLanguage();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAnnouncements = announcements.filter((item) => {
    const categoryMatch =
      selectedCategory === "all" || item.category === selectedCategory;

    const searchMatch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    return categoryMatch && searchMatch;
  });

  const statsData = {
    total: announcements.length,
    events: announcements.filter(a => a.category === "event").length,
    circulars: announcements.filter(a => a.category === "circular").length,
    attachments: announcements.filter(a => a.hasAttachment).length,
  };

  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-primary z-0" />
        <div className="relative max-w-7xl mx-auto px-4 py-24 text-center z-10">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            {t("Announcements & Circulars", "જાહેરાતો અને પરિપત્રો")}
          </h1>
          <p className="text-xl text-white/90">
            {t(
              "Stay informed about community news and updates.",
              "સમુદાયના સમાચાર અને સૂચનાઓથી માહિતગાર રહો."
            )}
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4">

          <AnnouncementsStats {...statsData} />

          <AnnouncementsFilterBar
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onCategoryChange={setSelectedCategory}
            onSearchChange={setSearchQuery}
          />

          <div className="space-y-6">
            {filteredAnnouncements.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.id} className="shadow-md overflow-hidden">
                  <CardContent className="p-6 flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <Badge className={categoryColors[item.category]}>
                        {categoryLabels[item.category]}
                      </Badge>
                      <h3 className="text-lg font-semibold mt-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {item.description}
                      </p>
                      {item.hasAttachment && (
                        <Button size="sm" variant="outline" className="mt-3">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

        </div>
      </section>
    </Layout>
  );
}
