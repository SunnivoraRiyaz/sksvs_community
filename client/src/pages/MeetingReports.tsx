import { useState } from "react";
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
  MessageSquare
} from "lucide-react";
import { useLanguage } from "@/lib/language";
import { toast } from "sonner";

interface MeetingReport {
  id: string;
  title: string;
  date: string;
  venue: string;
  agenda: string[];
  summary: string;
  decisions: string[];
  hasAttachment: boolean;
}

const meetings: MeetingReport[] = [
  {
    id: "1",
    title: "General Body Meeting - Annual",
    date: "January 18, 2026",
    venue: "Galgaliya Dhaba, Jetpur",
    agenda: [
      "Review of Q4 2025 activities and achievements",
      "Financial statements and budget utilization",
      "Planning for Annual General Meeting 2026",
      "Scholarship disbursement updates",
    ],
    summary: "The quarterly review meeting was attended by 18 executive committee members. The meeting focused on evaluating the impact of community programs implemented during Q4 2025 and planning for the upcoming year.",
    decisions: [
      "Annual General Meeting scheduled for January 25, 2026",
      "Scholarship fund to be increased by 20% for academic year 2026-27",
      "New sub-committee formed for youth engagement programs",
      "Digital membership portal to be launched by March 2026",
    ],
    hasAttachment: true,
  },
  {
    id: "2",
    title: "Education Committee - Scholarship Review",
    date: "November 28, 2025",
    venue: "AYZ Hotel, Veraval",
    agenda: [
      "Review of scholarship applications for 2025-26",
      "Selection criteria and evaluation process",
      "Budget allocation for different education levels",
      "Mentorship program launch",
    ],
    summary: "The education committee reviewed 127 scholarship applications received for the academic year 2025-26. After careful evaluation, 85 students were selected for scholarships ranging from ₹5,000 to ₹50,000 based on merit and financial need.",
    decisions: [
      "85 scholarships approved with total disbursement of ₹18,50,000",
      "Introduction of merit-cum-means based scholarship category",
      "Partnership with coaching centers for competitive exam preparation",
      "Monthly webinar series for career guidance to be initiated",
    ],
    hasAttachment: true,
  },
  {
    id: "3",
    title: "Healthcare Initiative Planning Meeting",
    date: "November 10, 2024",
    venue: "Heart Care Hospital Conference Room, Junagadh",
    agenda: [
      "Health camp schedule for 2026",
      "Tie-up with hospitals for discounted treatment",
      "Emergency medical fund guidelines",
      "Mental health awareness programs",
    ],
    summary: "A productive session with participation from 12 healthcare professionals from the community. The focus was on expanding healthcare accessibility and introducing mental health support programs.",
    decisions: [
      "Quarterly health camps to be organized in 4 different cities",
      "MOU signed with 3 hospitals for 15% discount on treatments",
      "Emergency medical fund limit increased to ₹2,00,000 per case",
      "Mental health helpline to be launched with trained counselors",
    ],
    hasAttachment: true,
  },
  {
    id: "4",
    title: "Settlement Committee Meeting",
    date: "October 5, 2024",
    venue: "Town Hall, Una",
    agenda: [
      "President's address on community progress",
      "Financial report for H1 2025",
      "New member induction",
      "Open forum for suggestions",
    ],
    summary: "The mid-year general body meeting saw participation of over 200 community members. The president highlighted key achievements including the successful launch of the expert directory and increased scholarship disbursements.",
    decisions: [
      "Annual membership fee revised to ₹500 (from ₹300)",
      "Lifetime membership option introduced at ₹5,000",
      "Regional coordinators appointed for 5 new cities",
      "Women's wing to be formally established",
    ],
    hasAttachment: true,
  },
  {
    id: "5",
    title: "Executive Committee Meeting",
    date: "October 5, 2023",
    venue: "City Point, Mangrol",
    agenda: [
      "Review of community welfare projects",
      "Financial audit report review",
      "Member welfare fund allocation",
    ],
    summary: "Strategic review of ongoing welfare initiatives. The committee discussed the efficiency of current aid distribution and explored ways to optimize community resources.",
    decisions: [
      "New medical aid criteria approved",
      "Emergency fund allocation increased",
      "Quarterly audit process formalized",
    ],
    hasAttachment: true,
  },
  {
    id: "6",
    title: "Community Youth Connect",
    date: "August 15, 2024",
    venue: "Vora Hall, Aurangabad",
    agenda: [
      "Introduction to youth development programs",
      "Career counseling session feedback",
      "Planning for sports event 2025",
    ],
    summary: "An interactive session with over 50 youth members from the community. Discussions focused on professional development and community engagement through sports and networking.",
    decisions: [
      "Annual youth festival approved for next summer",
      "Mentorship platform for students to be created",
      "Local study groups initiated for competitive exams",
    ],
    hasAttachment: false,
  },
  {
    id: "7",
    title: "Business Networking Meet",
    date: "July 20, 2024",
    venue: "Grand Plaza, Rajkot",
    agenda: [
      "Inter-city business collaboration",
      "Community business directory update",
      "Financial support for startups",
    ],
    summary: "A gathering of community entrepreneurs to foster collaboration and support new business ventures within the samaj.",
    decisions: [
      "Monthly networking dinners to be hosted",
      "Business mentorship group established",
      "Interest-free loans for small businesses approved",
    ],
    hasAttachment: true,
  },
  {
    id: "8",
    title: "Women's Empowerment Seminar",
    date: "June 15, 2024",
    venue: "Public Library, Jetpur",
    agenda: [
      "Skill development workshops",
      "Financial literacy for women",
      "Support for home-based businesses",
    ],
    summary: "Focused discussion on enhancing opportunities for women in the community through education and skill-building.",
    decisions: [
      "Tailoring and computer classes to start in August",
      "Women's micro-finance circle created",
      "Annual women's business fair scheduled",
    ],
    hasAttachment: true,
  },
  {
    id: "9",
    title: "Legal Awareness Workshop",
    date: "May 10, 2024",
    venue: "Court Hall, Junagadh",
    agenda: [
      "Property law basics",
      "Rights and duties of citizens",
      "Community legal aid cell",
    ],
    summary: "Community lawyers provided insights into essential legal matters and addressed specific concerns of the members.",
    decisions: [
      "Free legal aid desk every Saturday",
      "Legal awareness booklet to be published",
      "Mediation cell formed for internal disputes",
    ],
    hasAttachment: false,
  },
  {
    id: "10",
    title: "Sports Committee Planning",
    date: "April 5, 2024",
    venue: "Stadium Cafe, Jetpur",
    agenda: [
      "Annual cricket tournament planning",
      "Infrastructure requirements for local grounds",
      "Youth talent scouting",
    ],
    summary: "Detailed planning for the summer sports festival with focus on youth participation and health awareness.",
    decisions: [
      "Inter-city cricket league starting May 15",
      "New sports equipment purchased for 3 centers",
      "Sports scholarship for state-level players introduced",
    ],
    hasAttachment: true,
  },
  {
    id: "11",
    title: "Charity & Zakat Coordination",
    date: "March 20, 2024",
    venue: "Mosque Hall, Veraval",
    agenda: [
      "Ramadan relief program planning",
      "Identification of needy families",
      "Distribution logistics",
    ],
    summary: "Strategic meeting to ensure efficient and dignified distribution of community aid during the holy month of Ramadan.",
    decisions: [
      "Food kits for 500 families approved",
      "Direct bank transfers for education aid",
      "Local volunteer teams assigned for distribution",
    ],
    hasAttachment: true,
  },
  {
    id: "12",
    title: "Digital Transformation Meeting",
    date: "February 15, 2024",
    venue: "IT Hub, Ahmedabad",
    agenda: [
      "SKSVS mobile app development",
      "Online membership records",
      "Social media engagement",
    ],
    summary: "Discussion on modernizing community communications and record-keeping through digital platforms.",
    decisions: [
      "App development contract awarded",
      "Member data digitization to be completed in 3 months",
      "Digital announcement system launched",
    ],
    hasAttachment: false,
  },
];

export default function MeetingReports() {
  const { t } = useLanguage();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const totalPages = Math.ceil(meetings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedMeetings = meetings.slice(startIndex, startIndex + itemsPerPage);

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

  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-primary dark:bg-black z-0" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-accent/20 z-10" />
        <div className="absolute inset-0 pattern-bg opacity-10 z-20" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 z-30">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl lg:text-6xl font-bold text-white mb-6">
              {t("Meeting Reports", "મીટિંગ રિપોર્ટ્સ")}
            </h1>
            <div className="h-1.5 w-24 bg-accent mx-auto mb-6 rounded-full shadow-lg" />
            <p className="text-xl text-white/90 leading-relaxed">
              {t("Documented records of community meetings, decisions, and action items for transparency and accountability.", "પારદર્શિતા અને જવાબદારી માટે સમુદાયની બેઠકો, નિર્ણયો અને એક્શન આઇટમ્સના દસ્તાવેજી રેકોર્ડ્સ.")}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {paginatedMeetings.map((meeting) => (
              <Card 
                key={meeting.id} 
                className="border-0 shadow-lg overflow-hidden bg-white dark:bg-card rounded-2xl"
                data-testid={`card-meeting-${meeting.id}`}
              >
                <CardContent className="p-0">
                  <div className="bg-gradient-to-r from-primary to-primary/80 p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                        <FileText className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-serif text-xl font-bold text-white mb-2">
                          {meeting.title}
                        </h3>
                        <div className="flex flex-wrap gap-4 text-sm text-white/80">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="h-4 w-4" />
                            {meeting.date}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin className="h-4 w-4" />
                            {meeting.venue}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Accordion type="single" collapsible className="px-5 sm:px-6 py-4">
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
                              <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                                {index + 1}
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="summary" className="border-b border-border">
                      <AccordionTrigger className="hover:no-underline py-4">
                        <div className="flex items-center gap-2">
                          <FileText className="h-5 w-5 text-accent-foreground" />
                          <span className="font-semibold">Summary</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {meeting.summary}
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="decisions" className="border-0">
                      <AccordionTrigger className="hover:no-underline py-4">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-chart-1" />
                          <span className="font-semibold">Decisions Taken</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <ul className="space-y-2">
                          {meeting.decisions.map((decision, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <CheckCircle className="h-4 w-4 text-chart-1 flex-shrink-0 mt-0.5" />
                              {decision}
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  <div className="bg-muted/30 px-6 py-4 flex items-center justify-between border-t border-border">
                    <div className="flex items-center gap-4">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-10 w-10 rounded-full hover:bg-white/50"
                        onClick={() => handleShare(meeting.title)}
                      >
                        <Share2 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-white/50">
                        <Link2 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-white/50">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                    </div>
                    {meeting.hasAttachment && (
                      <Button variant="outline" size="sm" className="gap-2 rounded-lg font-bold border-primary/20 hover:bg-primary/5 hover:text-primary">
                        <Download className="h-4 w-4" />
                        Report
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {meetings.length > itemsPerPage && (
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
            <div className="text-center py-16">
              <p className="text-muted-foreground">No reports found.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
