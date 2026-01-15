import { useState, useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Calendar, 
  MapPin, 
  Download, 
  FileText, 
  CheckCircle, 
  Target, 
  ChevronLeft, 
  ChevronRight,
  Share2,
  Link2,
  MessageSquare,
  Clock,
  Tag,
  Activity
} from "lucide-react";
import { useLanguage } from "@/lib/language";
import { toast } from "sonner";
import { MeetingsStats } from "@/components/meetings/MeetingsStats";
import { MeetingsFilterBar } from "@/components/meetings/MeetingsFilterBar";
import { Badge } from "@/components/ui/badge";

interface MeetingReport {
  id: string;
  title: string;
  date: string;
  time: string;
  year: string;
  venue: string;
  type: "general" | "executive" | "education" | "healthcare" | "settlement";
  status: "completed" | "scheduled" | "pending" | "re-scheduled" | "cancelled";
  attendance: number;
  agenda: string[];
  summary: string;
  decisions: string[];
  hasAttachment: boolean;
}

const meetings: MeetingReport[] = [
  {
    id: "1",
    title: "Annual General Body Meeting",
    date: "January 18, 2026",
    time: "10:30 AM",
    year: "2026",
    venue: "Galgaliya Dhaba, Jetpur",
    type: "general",
    status: "completed",
    attendance: 85,
    agenda: [
      "Review of Q4 2025 activities and achievements",
      "Financial statements and budget utilization",
      "Planning for Annual General Meeting 2026",
    ],
    summary: "The quarterly review meeting was attended by 18 executive committee members. The meeting focused on evaluating the impact of community programs.",
    decisions: [
      "Annual General Meeting scheduled for January 25, 2026",
      "Scholarship fund to be increased by 20%",
    ],
    hasAttachment: true,
  },
  {
    id: "2",
    title: "Education Committee - Scholarship Review",
    date: "November 28, 2025",
    time: "02:00 PM",
    year: "2025",
    venue: "AYZ Hotel, Veraval",
    type: "education",
    status: "completed",
    attendance: 12,
    agenda: [
      "Review of scholarship applications for 2025-26",
      "Selection criteria and evaluation process",
    ],
    summary: "The education committee reviewed 127 scholarship applications received for the academic year 2025-26.",
    decisions: [
      "85 scholarships approved with total disbursement of ₹18,50,000",
    ],
    hasAttachment: true,
  },
  {
    id: "3",
    title: "Healthcare Initiative Planning Meeting",
    date: "November 10, 2024",
    time: "11:00 AM",
    year: "2024",
    venue: "Heart Care Hospital, Junagadh",
    type: "healthcare",
    status: "completed",
    attendance: 15,
    agenda: [
      "Health camp schedule for 2026",
      "Tie-up with hospitals for discounted treatment",
    ],
    summary: "A productive session with participation from healthcare professionals from the community.",
    decisions: [
      "Quarterly health camps to be organized in 4 different cities",
    ],
    hasAttachment: true,
  },
  {
    id: "4",
    title: "Settlement Committee Dispute Resolution",
    date: "October 5, 2024",
    time: "04:30 PM",
    year: "2024",
    venue: "Town Hall, Una",
    type: "settlement",
    status: "completed",
    attendance: 25,
    agenda: [
      "Community dispute resolution",
      "Induction of new committee members",
    ],
    summary: "The mid-year settlement body meeting saw participation of over 200 community members.",
    decisions: [
      "New regional coordinators appointed",
    ],
    hasAttachment: true,
  },
  {
    id: "5",
    title: "Executive Committee Strategy Session",
    date: "January 15, 2026",
    time: "03:00 PM",
    year: "2026",
    venue: "City Point, Mangrol",
    type: "executive",
    status: "pending",
    attendance: 0,
    agenda: [
      "Welfare projects review",
      "Member welfare fund allocation",
    ],
    summary: "Meeting minutes pending formal recording of the strategic session.",
    decisions: [],
    hasAttachment: false,
  },
  {
    id: "6",
    title: "Upcoming Community Health Camp Planning",
    date: "February 05, 2026",
    time: "10:00 AM",
    year: "2026",
    venue: "Vora Hall, Aurangabad",
    type: "healthcare",
    status: "scheduled",
    attendance: 0,
    agenda: [
      "Logistics for upcoming camp",
      "Volunteer assignment",
    ],
    summary: "Planning phase for the upcoming February health drive.",
    decisions: [],
    hasAttachment: false,
  },
  {
    id: "7",
    title: "Business Networking Meet",
    date: "July 20, 2024",
    time: "07:00 PM",
    year: "2024",
    venue: "Grand Plaza, Rajkot",
    type: "general",
    status: "completed",
    attendance: 45,
    agenda: [
      "Inter-city business collaboration",
    ],
    summary: "A gathering of community entrepreneurs to foster collaboration.",
    decisions: [
      "Interest-free loans for small businesses approved",
    ],
    hasAttachment: true,
  },
  {
    id: "8",
    title: "Education Excellence Workshop",
    date: "March 15, 2026",
    time: "09:00 AM",
    year: "2026",
    venue: "Public Library, Jetpur",
    type: "education",
    status: "scheduled",
    attendance: 0,
    agenda: [
      "Modern study techniques",
    ],
    summary: "Workshop planned for high school students.",
    decisions: [],
    hasAttachment: false,
  },
  {
    id: "9",
    title: "Emergency Relief Meeting",
    date: "December 05, 2025",
    time: "11:30 AM",
    year: "2025",
    venue: "Mosque Hall, Veraval",
    type: "executive",
    status: "re-scheduled",
    attendance: 0,
    agenda: [
      "Flood relief coordination",
    ],
    summary: "Meeting re-scheduled due to weather conditions.",
    decisions: [],
    hasAttachment: false,
  },
  {
    id: "10",
    title: "Sports Committee Annual Meet",
    date: "April 05, 2024",
    time: "05:00 PM",
    year: "2024",
    venue: "Stadium Cafe, Jetpur",
    type: "general",
    status: "cancelled",
    attendance: 0,
    agenda: [
      "Tournament planning",
    ],
    summary: "Meeting cancelled due to unforeseen venue unavailability.",
    decisions: [],
    hasAttachment: false,
  },
  {
    id: "11",
    title: "Financial Audit Review",
    date: "January 10, 2026",
    time: "04:00 PM",
    year: "2026",
    venue: "SKSVS Office, Rajkot",
    type: "executive",
    status: "completed",
    attendance: 8,
    agenda: [
      "H2 2025 Audit report",
    ],
    summary: "Detailed review of the financial health of the organization.",
    decisions: [
      "Audit report approved with minor corrections",
    ],
    hasAttachment: true,
  },
  {
    id: "12",
    title: "Youth Career Guidance",
    date: "August 15, 2024",
    time: "11:00 AM",
    year: "2024",
    venue: "Vora Hall, Aurangabad",
    type: "education",
    status: "completed",
    attendance: 55,
    agenda: [
      "Career paths in 2025",
    ],
    summary: "Interactive session with community students.",
    decisions: [
      "Career mentorship program launched",
    ],
    hasAttachment: false,
  },
];

const statusColors = {
  completed: "bg-green-500/10 text-green-500 border-green-500/20",
  scheduled: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  pending: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  "re-scheduled": "bg-purple-500/10 text-purple-500 border-purple-500/20",
  cancelled: "bg-red-500/10 text-red-500 border-red-500/20",
};

export default function MeetingReports() {
  const { t } = useLanguage();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    year: "all",
    venue: "all",
    type: "all",
    status: "all",
  });

  const venues = useMemo(() => Array.from(new Set(meetings.map(m => m.venue))), []);
  const years = useMemo(() => Array.from(new Set(meetings.map(m => m.year))).sort((a, b) => b.localeCompare(a)), []);

  const filteredMeetings = useMemo(() => {
    return meetings.filter(meeting => {
      const matchesSearch = meeting.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           meeting.summary.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesYear = filters.year === "all" || meeting.year === filters.year;
      const matchesVenue = filters.venue === "all" || meeting.venue === filters.venue;
      const matchesType = filters.type === "all" || meeting.type === filters.type;
      const matchesStatus = filters.status === "all" || meeting.status === filters.status;

      return matchesSearch && matchesYear && matchesVenue && matchesType && matchesStatus;
    });
  }, [searchQuery, filters]);

  const statsData = useMemo(() => {
    const total = meetings.length;
    const completed = meetings.filter(m => m.status === "completed").length;
    const pending = meetings.filter(m => m.status === "pending").length;
    const upcoming = meetings.filter(m => m.status === "scheduled").length;
    const totalAttendance = meetings.reduce((acc, m) => acc + (m.attendance || 0), 0);
    const meetingsWithAttendance = meetings.filter(m => m.attendance > 0).length;
    const avgAttendance = meetingsWithAttendance > 0 ? Math.round(totalAttendance / meetingsWithAttendance) + "%" : "0%";
    const decisions = meetings.reduce((acc, m) => acc + (m.decisions?.length || 0), 0);

    return { total, completed, pending, upcoming, attendance: avgAttendance, decisions };
  }, []);

  const totalPages = Math.ceil(filteredMeetings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedMeetings = filteredMeetings.slice(startIndex, startIndex + itemsPerPage);

  const handleShare = (title: string) => {
    if (navigator.share) {
      navigator.share({
        title: title,
        url: window.location.href
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(`${title} - ${window.location.href}`);
      toast.success("Link copied to clipboard");
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFilterChange = (name: string, value: string) => {
    setFilters(prev => ({ ...prev, [name]: value }));
    setCurrentPage(1);
  };

  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-primary dark:bg-black z-0" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-accent/20 z-10" />
        <div className="absolute inset-0 pattern-bg opacity-10 z-20" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 z-30 text-center">
          <h1 className="font-serif text-4xl lg:text-6xl font-bold text-white mb-6">
            {t("Meeting Reports", "મીટિંગ રિપોર્ટ્સ")}
          </h1>
          <div className="h-1.5 w-24 bg-accent mx-auto mb-6 rounded-full shadow-lg" />
          <p className="text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            {t("Documented records of community meetings, decisions, and action items for transparency and accountability.", "પારદર્શિતા અને જવાબદારી માટે સમુદાયની બેઠકો, નિર્ણયો અને એક્શન આઇટમ્સના દસ્તાવેજી રેકોર્ડ્સ.")}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <MeetingsStats {...statsData} />

          <MeetingsFilterBar 
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filters={filters}
            onFilterChange={handleFilterChange}
            venues={venues}
            years={years}
          />

          <div className="max-w-4xl mx-auto space-y-6">
            {paginatedMeetings.map((meeting) => (
              <Card 
                key={meeting.id} 
                className="border-0 shadow-lg overflow-hidden bg-white dark:bg-card rounded-2xl"
                data-testid={`card-meeting-${meeting.id}`}
              >
                <CardContent className="p-0">
                  <div className="bg-gradient-to-r from-primary to-primary/80 p-5 sm:p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                          <FileText className="h-6 w-6 text-white" />
                        </div>
                        <div className="min-w-0">
                          <Badge variant="outline" className={`mb-2 font-bold uppercase text-[10px] ${statusColors[meeting.status]}`}>
                            {meeting.status}
                          </Badge>
                          <h3 className="font-serif text-xl font-bold text-white mb-2">
                            {meeting.title}
                          </h3>
                          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-4 w-4" />
                              {meeting.date}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Clock className="h-4 w-4" />
                              {meeting.time}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <MapPin className="h-4 w-4" />
                              {meeting.venue}
                            </div>
                          </div>
                        </div>
                      </div>
                      <Badge className="bg-accent text-primary-foreground font-bold hidden sm:flex">
                        {meeting.type}
                      </Badge>
                    </div>
                  </div>

                  <Accordion type="single" collapsible className="px-5 sm:px-6 py-2">
                    {meeting.agenda.length > 0 && (
                      <AccordionItem value="agenda" className="border-b border-border">
                        <AccordionTrigger className="hover:no-underline py-4">
                          <div className="flex items-center gap-2">
                            <Target className="h-5 w-5 text-primary" />
                            <span className="font-semibold">Agenda</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-4">
                          <ul className="space-y-2">
                            {meeting.agenda.map((item, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                                  {index + 1}
                                </span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    )}

                    <AccordionItem value="summary" className="border-b border-border">
                      <AccordionTrigger className="hover:no-underline py-4">
                        <div className="flex items-center gap-2">
                          <FileText className="h-5 w-5 text-accent-foreground" />
                          <span className="font-semibold">Meeting Summary</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {meeting.summary}
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    {meeting.decisions.length > 0 && (
                      <AccordionItem value="decisions" className="border-0">
                        <AccordionTrigger className="hover:no-underline py-4">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-5 w-5 text-green-500" />
                            <span className="font-semibold">Decisions Taken</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-4">
                          <ul className="space-y-2">
                            {meeting.decisions.map((decision, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                                {decision}
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    )}
                  </Accordion>

                  <div className="bg-muted/30 px-6 py-4 flex items-center justify-between border-t border-border">
                    <div className="flex items-center gap-4">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-10 w-10 rounded-full hover:bg-white/50"
                        onClick={() => handleShare(meeting.title)}
                      >
                        <Share2 className="h-4 w-4 text-muted-foreground" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-white/50">
                        <Link2 className="h-4 w-4 text-muted-foreground" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-white/50">
                        <MessageSquare className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </div>
                    {meeting.hasAttachment && (
                      <Button variant="outline" size="sm" className="gap-2 rounded-lg font-bold border-primary/20 hover:bg-primary/5 hover:text-primary">
                        <Download className="h-4 w-4" />
                        Download PDF
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredMeetings.length > itemsPerPage && (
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
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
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
                ))}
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

          {paginatedMeetings.length === 0 && (
            <div className="text-center py-20 bg-white/50 dark:bg-card/50 rounded-2xl border border-dashed border-border mt-10">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
              <p className="text-muted-foreground font-bold">No meeting reports found matching your criteria.</p>
              <Button 
                variant="link" 
                onClick={() => {
                  setFilters({ year: "all", venue: "all", type: "all", status: "all" });
                  setSearchQuery("");
                }}
                className="text-primary font-bold mt-2"
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
