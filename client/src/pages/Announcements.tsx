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
  ChevronLeft,
  ChevronRight,
  Share2,
  Link2,
  MessageSquare,
  FileText,
  Paperclip,
} from "lucide-react";
import { useLanguage } from "@/lib/language";
import { AnnouncementsStats } from "@/components/announcements/AnnouncementsStats";
import { AnnouncementsFilterBar } from "@/components/announcements/AnnouncementsFilterBar";
import { toast } from "sonner";

interface Attachment {
  name: string;
  size: string;
  type: "pdf" | "image";
}

interface Announcement {
  id: string;
  title: string;
  guTitle: string;
  date: string;
  category: "announcement" | "circular" | "event";
  description: string;
  guDescription: string;
  hasAttachment: boolean;
  attachments?: Attachment[];
  icon: typeof Megaphone;
}

const announcements: Announcement[] = [
  {
    id: "1",
    title: "Annual General Meeting 2026",
    guTitle: "વાર્ષિક સામાન્ય સભા ૨૦૨૬",
    date: "January 25, 2026",
    category: "event",
    description:
      "All community members are cordially invited to attend the Annual General Meeting to be held at Community Hall, Rajkot.",
    guDescription:
      "રાજકોટ સ્થિત કમ્યુનિટી હોલ ખાતે યોજાનારી વાર્ષિક સામાન્ય સભામાં તમામ સમુદાયના સભ્યોને સૌજન્યપૂર્વક હાજરી આપવા આમંત્રણ આપવામાં આવે છે.",
    hasAttachment: true,
    attachments: [
      { name: "Event_Schedule_2026.pdf", size: "2.4 MB", type: "pdf" },
      { name: "Registration_Form.pdf", size: "856 KB", type: "pdf" },
    ],
    icon: Users,
  },
  {
    id: "2",
    title: "Scholarship Application Deadline Extended",
    guTitle: "સ્કોલરશિપ અરજીની અંતિમ તારીખ વધારવામાં આવી",
    date: "January 15, 2026",
    category: "announcement",
    description:
      "The deadline for SKSVS Education Scholarship 2026 has been extended.",
    guDescription:
      "SKSVS એજ્યુકેશન સ્કોલરશિપ ૨૦૨૬ માટે અરજી કરવાની અંતિમ તારીખ વધારવામાં આવી છે.",
    hasAttachment: true,
    attachments: [
      { name: "Scholarship_Guidelines.pdf", size: "1.2 MB", type: "pdf" },
    ],
    icon: BookOpen,
  },
  {
    id: "3",
    title: "Community Health Camp - Free Check-ups",
    guTitle: "સમુદાય આરોગ્ય કેમ્પ – મફત ચેકઅપ",
    date: "January 10, 2026",
    category: "event",
    description:
      "Free health check-up camp for all community members.",
    guDescription:
      "સમુદાયના તમામ સભ્યો માટે મફત આરોગ્ય તપાસ કેમ્પનું આયોજન કરવામાં આવ્યું છે.",
    hasAttachment: true,
    attachments: [
      { name: "Health_Camp_Poster.jpg", size: "3.5 MB", type: "image" },
    ],
    icon: Heart,
  },
  {
    id: "4",
    title: "Updated Membership Guidelines",
    guTitle: "સભ્યપદ માર્ગદર્શિકા અપડેટ",
    date: "January 5, 2026",
    category: "circular",
    description:
      "Updated guidelines for membership registration and renewal.",
    guDescription:
      "સભ્યપદ નોંધણી અને નવીકરણ માટેની નવી અને અપડેટ માર્ગદર્શિકા જાહેર કરવામાં આવી છે.",
    hasAttachment: true,
    attachments: [
      { name: "Membership_Form_2026.pdf", size: "920 KB", type: "pdf" },
    ],
    icon: Megaphone,
  },
  {
    id: "5",
    title: "Condolence - Late Haji Yusuf Bhai",
    guTitle: "શોક સંદેશ – مرحુમ હાજી યુસુફ ભાઈ",
    date: "December 28, 2025",
    category: "announcement",
    description:
      "With deep sorrow, we inform the community about the passing.",
    guDescription:
      "ઘોર દુઃખ સાથે અમે સમુદાયને مرحુમ હાજી યુસુફ ભાઈના અવસાનની જાણ કરીએ છીએ. અલ્લાહ તેમને જન્નતુલ ફિરદૌસ અતા કરે.",
    hasAttachment: false,
    icon: Heart,
  },
  {
    id: "6",
    title: "New Community Library Opening",
    guTitle: "નવી સમુદાય લાઇબ્રેરીનું ઉદ્ઘાટન",
    date: "December 20, 2025",
    category: "event",
    description:
      "Join us for the inauguration of the new SKSVS Community Library featuring educational resources.",
    guDescription:
      "શૈક્ષણિક સંસાધનો સાથે નવી SKSVS સમુદાય લાઇબ્રેરીના ઉદ્ઘાટન કાર્યક્રમમાં જોડાઓ.",
    hasAttachment: false,
    icon: BookOpen,
  },
  {
    id: "7",
    title: "Quarterly Newsletter - Winter 2025",
    guTitle: "ત્રિમાસિક ન્યૂઝલેટર – શિયાળો ૨૦૨૫",
    date: "December 15, 2025",
    category: "circular",
    description:
      "The latest edition of our community newsletter is now available for download.",
    guDescription:
      "સમુદાયના ન્યૂઝલેટરનું નવીનતમ સંસ્કરણ હવે ડાઉનલોડ માટે ઉપલબ્ધ છે.",
    hasAttachment: true,
    attachments: [
      { name: "Newsletter_Winter_2025.pdf", size: "5.8 MB", type: "pdf" },
    ],
    icon: Megaphone,
  },
  {
    id: "8",
    title: "Youth Career Workshop",
    guTitle: "યુવા કારકિર્દી વર્કશોપ",
    date: "December 10, 2025",
    category: "event",
    description:
      "Special workshop for graduates and students focusing on modern career paths.",
    guDescription:
      "સ્નાતકો અને વિદ્યાર્થીઓ માટે આધુનિક કારકિર્દી માર્ગો પર કેન્દ્રિત વિશેષ વર્કશોપ.",
    hasAttachment: true,
    attachments: [
      { name: "Workshop_Agenda.pdf", size: "1.1 MB", type: "pdf" },
    ],
    icon: Users,
  },
  {
    id: "9",
    title: "Blood Donation Drive",
    guTitle: "રક્તદાન અભિયાન",
    date: "December 5, 2025",
    category: "event",
    description:
      "Annual blood donation drive in collaboration with local blood banks.",
    guDescription:
      "સ્થાનિક બ્લડ બેન્કોના સહયોગથી વાર્ષિક રક્તદાન અભિયાનનું આયોજન.",
    hasAttachment: false,
    icon: Heart,
  },
  {
    id: "10",
    title: "Haj 2026 Registration Guidelines",
    guTitle: "હજ ૨૦૨૬ નોંધણી માર્ગદર્શિકા",
    date: "November 25, 2025",
    category: "announcement",
    description:
      "Important instructions for members planning Haj pilgrimage in 2026.",
    guDescription:
      "૨૦૨૬માં હજ યાત્રાની યોજના બનાવતા સભ્યો માટે મહત્વપૂર્ણ સૂચનાઓ.",
    hasAttachment: true,
    attachments: [
      { name: "Haj_Checklist.pdf", size: "1.5 MB", type: "pdf" },
    ],
    icon: BookOpen,
  },
  {
    id: "11",
    title: "Voter ID Registration Awareness",
    guTitle: "મતદાર ઓળખપત્ર નોંધણી જાગૃતિ",
    date: "November 15, 2025",
    category: "circular",
    description:
      "Guidelines for new voter registration and corrections.",
    guDescription:
      "નવા મતદાર નોંધણી અને સુધારા માટેની માર્ગદર્શિકા.",
    hasAttachment: true,
    attachments: [
      { name: "Registration_Process.pdf", size: "850 KB", type: "pdf" },
    ],
    icon: Megaphone,
  },
  {
    id: "12",
    title: "Community Sports Tournament",
    guTitle: "સમુદાય રમતોત્સવ ટૂર્નામેન્ટ",
    date: "November 10, 2025",
    category: "event",
    description:
      "Cricket and Football tournament registrations now open.",
    guDescription:
      "ક્રિકેટ અને ફૂટબોલ ટૂર્નામેન્ટ માટે નોંધણી હવે ખુલ્લી છે.",
    hasAttachment: true,
    attachments: [
      { name: "Sports_Rules.pdf", size: "1.3 MB", type: "pdf" },
      { name: "Entry_Form.pdf", size: "450 KB", type: "pdf" },
    ],
    icon: Users,
  },
];

const categoryColors = {
  announcement: "bg-primary/10 text-primary border-primary/20",
  circular: "bg-accent/20 text-accent-foreground border-accent/30",
  event: "bg-chart-3/10 text-chart-3 border-chart-3/20",
};

const categoryLabels = {
  announcement: { en: "Announcement", gu: "જાહેરાત" },
  circular: { en: "Circular", gu: "પરિપત્ર" },
  event: { en: "Event", gu: "કાર્યક્રમ" },
};

export default function Announcements() {
  const { t } = useLanguage();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleShare = (title: string) => {
    if (navigator.share) {
      navigator
        .share({
          title,
          url: window.location.href,
        })
        .catch(console.error);
    } else {
      navigator.clipboard.writeText(`${title} - ${window.location.href}`);
      toast.success(t("Link copied to clipboard", "લિંક ક્લિપબોર્ડમાં કૉપી થઈ ગઈ છે"));
    }
  };

  const filteredAnnouncements = announcements.filter((item) => {
    const categoryMatch =
      selectedCategory === "all" || item.category === selectedCategory;

    const searchMatch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.guTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.guDescription.toLowerCase().includes(searchQuery.toLowerCase());

    return categoryMatch && searchMatch;
  });

  const totalPages = Math.ceil(filteredAnnouncements.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedAnnouncements = filteredAnnouncements.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const statsData = {
    total: announcements.length,
    events: announcements.filter((a) => a.category === "event").length,
    circulars: announcements.filter((a) => a.category === "circular").length,
    attachments: announcements.filter((a) => a.hasAttachment).length,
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
              "સમુદાયના માટે થતી જાહેરાતો અને સૂચનાઓથી માહિતગાર રહો."
            )}
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4">

          <AnnouncementsStats {...statsData} />

          <AnnouncementsFilterBar
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onCategoryChange={setSelectedCategory}
            onSearchChange={setSearchQuery}
          />

          <div className="space-y-6">
            {paginatedAnnouncements.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.id}
                  className="shadow-lg border-0 bg-white dark:bg-card overflow-hidden rounded-2xl"
                >
                  <CardContent className="p-0">
                    <div className="p-6">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <Badge
                            variant="outline"
                            className={`mb-2 font-bold ${categoryColors[item.category]}`}
                          >
                            {t(
                              categoryLabels[item.category].en,
                              categoryLabels[item.category].gu
                            )}
                          </Badge>

                          <h3 className="text-xl font-bold text-foreground">
                            {t(item.title, item.guTitle)}
                          </h3>

                          <div className="flex items-center gap-2 text-muted-foreground text-sm mt-1">
                            <Calendar className="h-4 w-4" />
                            {item.date}
                          </div>

                          <p className="text-muted-foreground mt-4 leading-relaxed">
                            {t(item.description, item.guDescription)}
                          </p>
                        </div>
                      </div>

                      {/* ATTACHMENTS */}
                      {item.hasAttachment && item.attachments && (
                        <div className="mt-6 pt-6 border-t border-border">
                          <div className="flex items-center gap-2 mb-4">
                            <Paperclip className="h-4 w-4 text-primary" />
                            <span className="text-sm font-bold text-foreground">
                              {t("Attachments", "જોડાણો")} (
                              {item.attachments.length})
                            </span>
                          </div>

                          <div className="space-y-3">
                            {item.attachments.map((file, idx) => (
                              <div
                                key={idx}
                                className="flex items-center justify-between p-4 rounded-xl bg-muted/50 border border-border group hover:bg-muted transition-colors"
                              >
                                <div className="flex items-center gap-4">
                                  <div className="p-2 rounded-lg bg-background text-primary">
                                    <FileText className="h-5 w-5" />
                                  </div>
                                  <div>
                                    <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                                      {file.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                      {file.size}
                                    </p>
                                  </div>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="text-muted-foreground hover:text-primary"
                                >
                                  <Download className="h-5 w-5" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* ACTION BAR */}
                    <div className="bg-muted/30 px-6 py-4 flex items-center justify-between border-t border-border">
                      <div className="flex items-center gap-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-10 w-10 rounded-full hover:bg-white/50"
                          onClick={() => handleShare(item.title)}
                        >
                          <Share2 className="h-4 w-4" />
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-10 w-10 rounded-full hover:bg-white/50"
                        >
                          <Link2 className="h-4 w-4" />
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-10 w-10 rounded-full hover:bg-white/50"
                        >
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </div>

                      <Button
                        variant="link"
                        className="font-bold text-primary p-0 h-auto"
                      >
                        {t("Read More", "વધુ વાંચો")}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* PAGINATION */}
          {filteredAnnouncements.length > itemsPerPage && (
            <div className="mt-12 flex justify-center items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="rounded-xl border-primary/20"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>

              <div className="flex items-center gap-1 mx-4">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      onClick={() => handlePageChange(page)}
                      className={`w-10 h-10 rounded-xl font-bold ${
                        currentPage === page
                          ? "bg-primary text-white shadow-lg shadow-primary/30"
                          : "border-primary/20 text-muted-foreground hover:text-primary hover:bg-primary/5"
                      }`}
                    >
                      {page}
                    </Button>
                  )
                )}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="rounded-xl border-primary/20"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
