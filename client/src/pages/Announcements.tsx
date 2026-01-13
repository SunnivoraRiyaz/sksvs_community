import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Download, Megaphone, Users, Heart, BookOpen } from "lucide-react";
import { useLanguage } from "@/lib/language";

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
    description: "All community members are cordially invited to attend the Annual General Meeting to be held at Community Hall, Rajkot. Agenda includes election of new office bearers and review of yearly activities.",
    hasAttachment: true,
    attachmentType: "pdf",
    icon: Users,
  },
  {
    id: "2",
    title: "Scholarship Application Deadline Extended",
    date: "January 15, 2026",
    category: "announcement",
    description: "The deadline for SKSVS Education Scholarship 2026 has been extended to February 15, 2026. Students pursuing undergraduate and postgraduate degrees are encouraged to apply.",
    hasAttachment: true,
    attachmentType: "pdf",
    icon: BookOpen,
  },
  {
    id: "3",
    title: "Community Health Camp - Free Check-ups",
    date: "January 10, 2026",
    category: "event",
    description: "Free health check-up camp for all community members on February 5, 2026 at Sunnivora Community Center. Services include general check-up, eye examination, dental consultation, and blood tests.",
    hasAttachment: true,
    attachmentType: "image",
    icon: Heart,
  },
  {
    id: "4",
    title: "Updated Membership Guidelines",
    date: "January 5, 2026",
    category: "circular",
    description: "Please note the updated guidelines for membership registration and renewal. All existing members are requested to update their profile information by March 31, 2026.",
    hasAttachment: true,
    attachmentType: "pdf",
    icon: Megaphone,
  },
  {
    id: "5",
    title: "Condolence - Late Haji Yusuf Bhai",
    date: "December 28, 2025",
    category: "announcement",
    description: "With deep sorrow, we inform the community about the passing of respected elder Haji Yusuf Bhai Patel. May Allah grant him the highest place in Jannah. Fatiha will be held at the community mosque.",
    hasAttachment: false,
    icon: Heart,
  },
  {
    id: "6",
    title: "Youth Workshop: Career Guidance",
    date: "December 20, 2025",
    category: "event",
    description: "Interactive workshop for students and young professionals on career planning, resume building, and interview skills. Led by industry experts from our community. Limited seats available.",
    hasAttachment: true,
    attachmentType: "pdf",
    icon: Users,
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
  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-primary dark:bg-black z-0" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-accent/20 z-10" />
        <div className="absolute inset-0 pattern-bg opacity-10 z-20" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 z-30">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl lg:text-6xl font-bold text-white mb-6">
              {t("Announcements & Circulars", "જાહેરાતો અને પરિપત્રો")}
            </h1>
            <div className="h-1.5 w-24 bg-accent mx-auto mb-6 rounded-full shadow-lg" />
            <p className="text-xl text-white/90 leading-relaxed">
              {t("Stay informed about community news, upcoming events, and important notices.", "સમુદાયના સમાચાર, આગામી કાર્યક્રમો અને મહત્વપૂર્ણ સૂચનાઓ વિશે માહિતગાર રહો.")}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {announcements.map((item) => {
              const Icon = item.icon;
              return (
                <Card 
                  key={item.id} 
                  className="card-hover border-0 shadow-md overflow-hidden"
                  data-testid={`card-announcement-${item.id}`}
                >
                  <CardContent className="p-0">
                    <div className="flex">
                      <div className={`w-1.5 ${
                        item.category === "announcement" ? "bg-primary" :
                        item.category === "circular" ? "bg-accent" : "bg-chart-3"
                      }`} />
                      <div className="flex-1 p-5 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            item.category === "announcement" ? "bg-primary/10" :
                            item.category === "circular" ? "bg-accent/20" : "bg-chart-3/10"
                          }`}>
                            <Icon className={`h-6 w-6 ${
                              item.category === "announcement" ? "text-primary" :
                              item.category === "circular" ? "text-accent-foreground" : "text-chart-3"
                            }`} />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <Badge variant="outline" className={categoryColors[item.category]}>
                                {categoryLabels[item.category]}
                              </Badge>
                              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                {item.date}
                              </div>
                            </div>
                            
                            <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                              {item.title}
                            </h3>
                            
                            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                              {item.description}
                            </p>
                            
                            {item.hasAttachment && (
                              <Button variant="outline" size="sm" className="gap-2" data-testid={`button-download-${item.id}`}>
                                <Download className="h-4 w-4" />
                                Download {item.attachmentType === "pdf" ? "PDF" : "Image"}
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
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
