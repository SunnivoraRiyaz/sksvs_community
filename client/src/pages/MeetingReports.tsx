import { useState, useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
  Activity,
} from "lucide-react";
import { useLanguage } from "@/lib/language";
import { toast } from "sonner";
import { MeetingsStats } from "@/components/meetings/MeetingsStats";
import { MeetingsFilterBar } from "@/components/meetings/MeetingsFilterBar";
import { Badge } from "@/components/ui/badge";

type BilingualText = { en: string; gu: string };

interface MeetingReport {
  id: string;
  title: BilingualText;
  date: BilingualText;
  time: BilingualText;
  year: string;
  venue: BilingualText;
  type: "general" | "executive" | "education" | "healthcare" | "settlement";
  status: "completed" | "scheduled" | "pending" | "re-scheduled" | "cancelled";
  attendance: number;
  agenda: BilingualText[];
  summary: BilingualText;
  decisions: BilingualText[];
  hasAttachment: boolean;
}

const includesSearch = (text: BilingualText, query: string) => {
  const q = query.toLowerCase();
  return text.en.toLowerCase().includes(q) || text.gu.toLowerCase().includes(q);
};

const meetings: MeetingReport[] = [
  {
    id: "1",
    title: {
      en: "Annual General Body Meeting",
      gu: "વાર્ષિક સામાન્ય સભા બેઠક",
    },
    date: {
      en: "January 18, 2026",
      gu: "18 જાન્યુઆરી, 2026",
    },
    time: {
      en: "10:30 AM",
      gu: "સવારના 10:30 વાગ્યે",
    },
    year: "2026",
    venue: {
      en: "Galgaliya Dhaba, Jetpur",
      gu: "ગલગલિયા ઢાબા, જેતપુર",
    },
    type: "general",
    status: "completed",
    attendance: 85,
    agenda: [
      {
        en: "Review of Q4 2025 activities and achievements",
        gu: "2025 ના ચોથા ત્રિમાસિકની પ્રવૃત્તિઓ અને સિદ્ધિઓની સમીક્ષા",
      },
      {
        en: "Financial statements and budget utilization",
        gu: "નાણાકીય અહેવાલો અને બજેટના ઉપયોગ અંગે ચર્ચા",
      },
      {
        en: "Planning for Annual General Meeting 2026",
        gu: "વાર્ષિક સામાન્ય સભા 2026 માટે આયોજન",
      },
    ],
    summary: {
      en: "The quarterly review meeting was attended by 18 executive committee members. The meeting focused on evaluating the impact of community programs.",
      gu: "ત્રિમાસિક સમીક્ષા બેઠકમાં 18 કાર્યકારી સમિતિના સભ્યોએ ભાગ લીધો હતો. બેઠકમાં સમુદાયના કાર્યક્રમોના પ્રભાવનું મૂલ્યાંકન કરવામાં આવ્યું હતું.",
    },
    decisions: [
      {
        en: "Annual General Meeting scheduled for January 25, 2026",
        gu: "વાર્ષિક સામાન્ય સભા બેઠક 25 જાન્યુઆરી, 2026 માટે નક્કી કરવામાં આવી",
      },
      {
        en: "Scholarship fund to be increased by 20%",
        gu: "શિષ્યવૃત્તિ ફંડમાં 20% વધારો કરવાનો નિર્ણય લેવામાં આવ્યો",
      },
    ],
    hasAttachment: true,
  },
  {
    id: "2",
    title: {
      en: "Education Committee - Scholarship Review",
      gu: "શિક્ષણ સમિતિ - શિષ્યવૃત્તિ સમીક્ષા બેઠક",
    },
    date: {
      en: "November 28, 2025",
      gu: "28 નવેમ્બર, 2025",
    },
    time: {
      en: "02:00 PM",
      gu: "બપોરે 2:00 વાગ્યે",
    },
    year: "2025",
    venue: {
      en: "AYZ Hotel, Veraval",
      gu: "એવાયઝેડ હોટેલ, વેરાવળ",
    },
    type: "education",
    status: "completed",
    attendance: 12,
    agenda: [
      {
        en: "Review of scholarship applications for 2025-26",
        gu: "2025-26 માટેની શિષ્યવૃત્તિ અરજીઓની સમીક્ષા",
      },
      {
        en: "Selection criteria and evaluation process",
        gu: "પસંદગી માપદંડ અને મૂલ્યાંકન પ્રક્રિયા",
      },
    ],
    summary: {
      en: "The education committee reviewed 127 scholarship applications received for the academic year 2025-26.",
      gu: "શૈક્ષણિક વર્ષ 2025-26 માટે પ્રાપ્ત થયેલી 127 શિષ્યવૃત્તિ અરજીઓની સમિતિ દ્વારા સમીક્ષા કરવામાં આવી.",
    },
    decisions: [
      {
        en: "85 scholarships approved with total disbursement of ₹18,50,000",
        gu: "કુલ ₹18,50,000 ની રકમ સાથે 85 શિષ્યવૃત્તિઓ મંજૂર કરવામાં આવી",
      },
    ],
    hasAttachment: true,
  },
  {
    id: "3",
    title: {
      en: "Healthcare Initiative Planning Meeting",
      gu: "આરોગ્ય પહેલ આયોજન બેઠક",
    },
    date: {
      en: "November 10, 2024",
      gu: "10 નવેમ્બર, 2024",
    },
    time: {
      en: "11:00 AM",
      gu: "સવારના 11:00 વાગ્યે",
    },
    year: "2024",
    venue: {
      en: "Heart Care Hospital, Junagadh",
      gu: "હાર્ટ કેર હોસ્પિટલ, જૂનાગઢ",
    },
    type: "healthcare",
    status: "completed",
    attendance: 15,
    agenda: [
      {
        en: "Health camp schedule for 2026",
        gu: "2026 માટે આરોગ્ય શિબિરનું સમયપત્રક",
      },
      {
        en: "Tie-up with hospitals for discounted treatment",
        gu: "રિયાયતી સારવાર માટે હોસ્પિટલો સાથે સહયોગ",
      },
    ],
    summary: {
      en: "A productive session with participation from healthcare professionals from the community.",
      gu: "સમુદાયના આરોગ્ય વ્યાવસાયિકોની ભાગીદારી સાથે એક ઉપયોગી બેઠક યોજાઈ.",
    },
    decisions: [
      {
        en: "Quarterly health camps to be organized in 4 different cities",
        gu: "ચાર અલગ-અલગ શહેરોમાં ત્રિમાસિક આરોગ્ય શિબિરો યોજવાનો નિર્ણય લેવાયો",
      },
    ],
    hasAttachment: true,
  },
  {
    id: "4",
    title: {
      en: "Settlement Committee Dispute Resolution",
      gu: "સેટલમેન્ટ કમિટી વિવાદ નિવારણ બેઠક",
    },
    date: {
      en: "October 5, 2024",
      gu: "5 ઑક્ટોબર, 2024",
    },
    time: {
      en: "04:30 PM",
      gu: "સાંજે 4:30 વાગ્યે",
    },
    year: "2024",
    venue: {
      en: "Town Hall, Una",
      gu: "ટાઉન હોલ, ઉના",
    },
    type: "settlement",
    status: "completed",
    attendance: 25,
    agenda: [
      {
        en: "Community dispute resolution",
        gu: "સમુદાયના વિવાદોના ન્યાયસંગત નિવારણ અંગે ચર્ચા",
      },
      {
        en: "Induction of new committee members",
        gu: "નવા કમિટી સભ્યોની નિમણૂક અને પરિચય",
      },
    ],
    summary: {
      en: "The mid-year settlement body meeting saw participation of over 200 community members.",
      gu: "મધ્યવર્ષીય સેટલમેન્ટ બોડી બેઠકમાં 200 થી વધુ સમુદાયના સભ્યોની સક્રિય ભાગીદારી રહી.",
    },
    decisions: [
      {
        en: "New regional coordinators appointed",
        gu: "નવા પ્રાદેશિક સંયોજકોની નિમણૂક કરવામાં આવી",
      },
    ],
    hasAttachment: true,
  },
  {
    id: "5",
    title: {
      en: "Executive Committee Strategy Session",
      gu: "એગ્ઝિક્યુટિવ કમિટી વ્યૂહરચના બેઠક",
    },
    date: {
      en: "January 15, 2026",
      gu: "15 જાન્યુઆરી, 2026",
    },
    time: {
      en: "03:00 PM",
      gu: "બપોરે 3:00 વાગ્યે",
    },
    year: "2026",
    venue: {
      en: "City Point, Mangrol",
      gu: "સિટી પોઇન્ટ, માંગરોળ",
    },
    type: "executive",
    status: "pending",
    attendance: 0,
    agenda: [
      {
        en: "Welfare projects review",
        gu: "કલ્યાણકારી પ્રોજેક્ટ્સની સમીક્ષા",
      },
      {
        en: "Member welfare fund allocation",
        gu: "સભ્યોના કલ્યાણ ફંડના વિતરણ અંગે ચર્ચા",
      },
    ],
    summary: {
      en: "Meeting minutes pending formal recording of the strategic session.",
      gu: "વ્યૂહાત્મક બેઠકની ઔપચારિક નોંધ હજુ બાકી છે.",
    },
    decisions: [],
    hasAttachment: false,
  },
  {
    id: "6",
    title: {
      en: "Upcoming Community Health Camp Planning",
      gu: "આગામી સમુદાય આરોગ્ય કેમ્પ આયોજન બેઠક",
    },
    date: {
      en: "February 05, 2026",
      gu: "5 ફેબ્રુઆરી, 2026",
    },
    time: {
      en: "10:00 AM",
      gu: "સવારે 10:00 વાગ્યે",
    },
    year: "2026",
    venue: {
      en: "Vora Hall, Aurangabad",
      gu: "વોરા હોલ, ઔરંગાબાદ",
    },
    type: "healthcare",
    status: "scheduled",
    attendance: 0,
    agenda: [
      {
        en: "Logistics for upcoming camp",
        gu: "આગામી કેમ્પ માટેની વ્યવસ્થાઓ અંગે ચર્ચા",
      },
      {
        en: "Volunteer assignment",
        gu: "સ્વયંસેવકોની જવાબદારીઓ ફાળવવી",
      },
    ],
    summary: {
      en: "Planning phase for the upcoming February health drive.",
      gu: "ફેબ્રુઆરીમાં યોજાનાર આરોગ્ય અભિયાન માટે આયોજન તબક્કો ચાલી રહ્યો છે.",
    },
    decisions: [],
    hasAttachment: false,
  },
  {
    id: "7",
    title: {
      en: "Business Networking Meet",
      gu: "વ્યવસાયિક નેટવર્કિંગ બેઠક",
    },
    date: {
      en: "July 20, 2024",
      gu: "20 જુલાઈ, 2024",
    },
    time: {
      en: "07:00 PM",
      gu: "સાંજે 7:00 વાગ્યે",
    },
    year: "2024",
    venue: {
      en: "Grand Plaza, Delwada",
      gu: "ગ્રાન્ડ પ્લાઝા, દેલવાડા",
    },
    type: "general",
    status: "completed",
    attendance: 45,
    agenda: [
      {
        en: "Inter-city business collaboration",
        gu: "શહેરો વચ્ચે વ્યવસાયિક સહકાર અંગે ચર્ચા",
      },
    ],
    summary: {
      en: "A gathering of community entrepreneurs to foster collaboration.",
      gu: "સમુદાયના ઉદ્યોગસાહસિકો વચ્ચે સહયોગ વધારવા માટેનું આયોજન.",
    },
    decisions: [
      {
        en: "Interest-free loans for small businesses approved",
        gu: "નાના વ્યવસાયો માટે વ્યાજમુક્ત લોન મંજૂર કરવામાં આવી",
      },
    ],
    hasAttachment: true,
  },
  {
    id: "8",
    title: {
      en: "Education Excellence Workshop",
      gu: "શૈક્ષણિક શ્રેષ્ઠતા વર્કશોપ",
    },
    date: {
      en: "March 15, 2026",
      gu: "15 માર્ચ, 2026",
    },
    time: {
      en: "09:00 AM",
      gu: "સવારે 9:00 વાગ્યે",
    },
    year: "2026",
    venue: {
      en: "Public Library, Jetpur",
      gu: "પબ્લિક લાઇબ્રેરી, જેતપુર",
    },
    type: "education",
    status: "scheduled",
    attendance: 0,
    agenda: [
      {
        en: "Modern study techniques",
        gu: "આધુનિક અભ્યાસ પદ્ધતિઓ",
      },
    ],
    summary: {
      en: "Workshop planned for high school students.",
      gu: "હાઈસ્કૂલના વિદ્યાર્થીઓ માટે આયોજન કરાયેલ વર્કશોપ.",
    },
    decisions: [],
    hasAttachment: false,
  },
  {
    id: "9",
    title: {
      en: "Emergency Relief Meeting",
      gu: "આપત્તિ રાહત બેઠક",
    },
    date: {
      en: "December 05, 2025",
      gu: "5 ડિસેમ્બર, 2025",
    },
    time: {
      en: "11:30 AM",
      gu: "સવારે 11:30 વાગ્યે",
    },
    year: "2025",
    venue: {
      en: "Mosque Hall, Veraval",
      gu: "મસ્જિદ હોલ, વેરાવળ",
    },
    type: "executive",
    status: "re-scheduled",
    attendance: 0,
    agenda: [
      {
        en: "Flood relief coordination",
        gu: "પૂર રાહત કામગીરીનું સંકલન",
      },
    ],
    summary: {
      en: "Meeting re-scheduled due to weather conditions.",
      gu: "હવામાનની પરિસ્થિતિને કારણે બેઠક ફરીથી નક્કી કરવામાં આવી.",
    },
    decisions: [],
    hasAttachment: false,
  },

  {
    id: "10",
    title: {
      en: "Sports Committee Annual Meet",
      gu: "ક્રીડા કમિટી વાર્ષિક બેઠક",
    },
    date: {
      en: "April 05, 2024",
      gu: "5 એપ્રિલ, 2024",
    },
    time: {
      en: "05:00 PM",
      gu: "સાંજે 5:00 વાગ્યે",
    },
    year: "2024",
    venue: {
      en: "Stadium Cafe, Jetpur",
      gu: "સ્ટેડિયમ કેફે, જેતપુર",
    },
    type: "general",
    status: "cancelled",
    attendance: 0,
    agenda: [
      {
        en: "Tournament planning",
        gu: "ટુર્નામેન્ટ આયોજન અંગે ચર્ચા",
      },
    ],
    summary: {
      en: "Meeting cancelled due to unforeseen venue unavailability.",
      gu: "સ્થળ ઉપલબ્ધ ન હોવાને કારણે બેઠક રદ કરવામાં આવી.",
    },
    decisions: [],
    hasAttachment: false,
  },
  {
    id: "11",
    title: {
      en: "Financial Audit Review",
      gu: "વિત્તીય ઓડિટ સમીક્ષા બેઠક",
    },
    date: {
      en: "January 10, 2026",
      gu: "10 જાન્યુઆરી, 2026",
    },
    time: {
      en: "04:00 PM",
      gu: "સાંજે 4:00 વાગ્યે",
    },
    year: "2026",
    venue: {
      en: "SKSVS Office, Junagadh",
      gu: "SKSVS ઓફિસ, જૂનાગઢ",
    },
    type: "executive",
    status: "completed",
    attendance: 8,
    agenda: [
      {
        en: "H2 2025 Audit report",
        gu: "2025 ના બીજા અર્ધ વર્ષનો ઓડિટ અહેવાલ",
      },
    ],
    summary: {
      en: "Detailed review of the financial health of the organization.",
      gu: "સંસ્થાની આર્થિક સ્થિતિની વિગતવાર સમીક્ષા કરવામાં આવી.",
    },
    decisions: [
      {
        en: "Audit report approved with minor corrections",
        gu: "નાના સુધારાઓ સાથે ઓડિટ અહેવાલ મંજૂર કરવામાં આવ્યો",
      },
    ],
    hasAttachment: true,
  },
  {
    id: "12",
    title: {
      en: "Youth Career Guidance",
      gu: "યુવા કારકિર્દી માર્ગદર્શન બેઠક",
    },
    date: {
      en: "August 15, 2024",
      gu: "15 ઑગસ્ટ, 2024",
    },
    time: {
      en: "11:00 AM",
      gu: "સવારે 11:00 વાગ્યે",
    },
    year: "2024",
    venue: {
      en: "Vora Hall, Aurangabad",
      gu: "વોરા હોલ, ઔરંગાબાદ",
    },
    type: "education",
    status: "completed",
    attendance: 55,
    agenda: [
      {
        en: "Career paths in 2025",
        gu: "2025 માટે કારકિર્દી માર્ગો",
      },
    ],
    summary: {
      en: "Interactive session with community students.",
      gu: "સમુદાયના વિદ્યાર્થીઓ સાથેનું સંવાદાત્મક સત્ર.",
    },
    decisions: [
      {
        en: "Career mentorship program launched",
        gu: "કારકિર્દી માર્ગદર્શન કાર્યક્રમ શરૂ કરવામાં આવ્યો",
      },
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

const statusLabels = {
  completed: { en: "Completed", gu: "પૂર્ણ થયેલ" },
  scheduled: { en: "Scheduled", gu: "નક્કી કરેલ" },
  pending: { en: "Pending", gu: "બાકી" },
  "re-scheduled": { en: "Re-Scheduled", gu: "ફરી નક્કી કરેલ" },
  cancelled: { en: "Cancelled", gu: "રદ કરેલ" },
};

const typeLabels = {
  general: { en: "General", gu: "સામાન્ય" },
  executive: { en: "Executive", gu: "કારોબારી" },
  education: { en: "Education", gu: "શિક્ષણ" },
  healthcare: { en: "Healthcare", gu: "આરોગ્ય" },
  settlement: { en: "Settlement", gu: "નિવારણ" },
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

  const venues = useMemo(() => {
    const unique = new Map<string, BilingualText>();

    meetings.forEach((m) => {
      unique.set(m.venue.en, m.venue);
    });

    return Array.from(unique.values());
  }, []);

  const venueOptions = useMemo(
    () => venues.map((v) => t(v.en, v.gu)),
    [venues, t],
  );

  const years = useMemo(
    () =>
      Array.from(new Set(meetings.map((m) => m.year))).sort((a, b) =>
        b.localeCompare(a),
      ),
    [],
  );

  const tr = (x: BilingualText) => `${x.en} ${x.gu}`.toLowerCase();

  const filteredMeetings = useMemo(() => {
    return meetings.filter((meeting) => {
      const matchesSearch =
        tr(meeting.title).includes(searchQuery.toLowerCase()) ||
        tr(meeting.summary).includes(searchQuery.toLowerCase());

      const matchesYear =
        filters.year === "all" || meeting.year === filters.year;

      const matchesVenue =
        filters.venue === "all" ||
        meeting.venue.en === filters.venue ||
        meeting.venue.gu === filters.venue;

      const matchesType =
        filters.type === "all" || meeting.type === filters.type;

      const matchesStatus =
        filters.status === "all" || meeting.status === filters.status;

      return (
        matchesSearch &&
        matchesYear &&
        matchesVenue &&
        matchesType &&
        matchesStatus
      );
    });
  }, [searchQuery, filters]);

  const statsData = useMemo(() => {
    const total = meetings.length;
    const completed = meetings.filter((m) => m.status === "completed").length;
    const pending = meetings.filter((m) => m.status === "pending").length;
    const upcoming = meetings.filter((m) => m.status === "scheduled").length;
    const totalAttendance = meetings.reduce(
      (acc, m) => acc + (m.attendance || 0),
      0,
    );
    const meetingsWithAttendance = meetings.filter(
      (m) => m.attendance > 0,
    ).length;
    const avgAttendance =
      meetingsWithAttendance > 0
        ? Math.round(totalAttendance / meetingsWithAttendance) + "%"
        : "0%";
    const decisions = meetings.reduce(
      (acc, m) => acc + (m.decisions?.length || 0),
      0,
    );

    return {
      total,
      completed,
      pending,
      upcoming,
      attendance: avgAttendance,
      decisions,
    };
  }, []);

  const totalPages = Math.ceil(filteredMeetings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedMeetings = filteredMeetings.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handleShare = (title: BilingualText) => {
    const text = t(title.en, title.gu);

    if (navigator.share) {
      navigator
        .share({
          title: text,
          url: window.location.href,
        })
        .catch(console.error);
    } else {
      navigator.clipboard.writeText(`${text} - ${window.location.href}`);
      toast.success("Link copied to clipboard");
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFilterChange = (name: string, value: string) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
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
            {t("Meeting Reports", "સમાજ ની બેઠકો ના અહેવાલો")}
          </h1>
          <div className="h-1.5 w-24 bg-accent mx-auto mb-6 rounded-full shadow-lg" />
          <p className="text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            {t(
              "Documented records of community meetings, decisions, and action items for transparency and accountability.",
              "પારદર્શિતા અને જવાબદારી માટે સમુદાયની બેઠકો, નિર્ણયો અને થતી કાર્યવાહી ના દસ્તાવેજી અહેવાલો.",
            )}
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
            venues={venueOptions}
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
                          <Badge
                            variant="outline"
                            className={`mb-2 font-bold uppercase text-[10px] ${statusColors[meeting.status]}`}
                          >
                            {t(
                              statusLabels[meeting.status].en,
                              statusLabels[meeting.status].gu,
                            )}
                          </Badge>
                          <h3 className="font-serif text-xl font-bold text-white mb-2">
                            {t(meeting.title.en, meeting.title.gu)}
                          </h3>
                          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-4 w-4" />
                              {t(meeting.date.en, meeting.date.gu)}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Clock className="h-4 w-4" />
                              {t(meeting.time.en, meeting.time.gu)}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <MapPin className="h-4 w-4" />
                              {t(meeting.venue.en, meeting.venue.gu)}
                            </div>
                            <div className="flex items-center gap-1.5 text-accent-foreground font-bold">
                              <FileText className="h-4 w-4" />
                              {t("Attendance", "હાજરી")}: {meeting.attendance}
                            </div>
                          </div>
                        </div>
                      </div>
                      <Badge className="bg-accent text-primary-foreground font-bold hidden sm:flex">
                        {t(
                          typeLabels[meeting.type].en,
                          typeLabels[meeting.type].gu,
                        )}
                      </Badge>
                    </div>
                  </div>

                  <Accordion
                    type="single"
                    collapsible
                    className="px-5 sm:px-6 py-2"
                  >
                    {meeting.agenda.length > 0 && (
                      <AccordionItem
                        value="agenda"
                        className="border-b border-border"
                      >
                        <AccordionTrigger className="hover:no-underline py-4">
                          <div className="flex items-center gap-2">
                            <Target className="h-5 w-5 text-primary" />
                            <span className="font-semibold">
                              {t("Agenda", "કાર્યસૂચિ")}
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-4">
                          <ul className="space-y-2">
                            {meeting.agenda.map((item, index) => (
                              <li
                                key={index}
                                className="flex items-start gap-2 text-sm text-muted-foreground"
                              >
                                <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                                  {index + 1}
                                </span>
                                {t(item.en, item.gu)}
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    )}

                    <AccordionItem
                      value="summary"
                      className="border-b border-border"
                    >
                      <AccordionTrigger className="hover:no-underline py-4">
                        <div className="flex items-center gap-2">
                          <FileText className="h-5 w-5 text-accent-foreground" />
                          <span className="font-semibold">
                            {t("Meeting Summary", "બેઠકનો સારાંશ")}
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {t(meeting.summary.en, meeting.summary.gu)}
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    {meeting.decisions.length > 0 && (
                      <AccordionItem value="decisions" className="border-0">
                        <AccordionTrigger className="hover:no-underline py-4">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-5 w-5 text-green-500" />
                            <span className="font-semibold">
                              {t("Decisions Taken", "લવામાં આવેલા નિર્ણયો")}
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-4">
                          <ul className="space-y-2">
                            {meeting.decisions.map((decision, index) => (
                              <li
                                key={index}
                                className="flex items-start gap-2 text-sm text-muted-foreground"
                              >
                                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                                {t(decision.en, decision.gu)}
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
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 rounded-full hover:bg-white/50"
                      >
                        <Link2 className="h-4 w-4 text-muted-foreground" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 rounded-full hover:bg-white/50"
                      >
                        <MessageSquare className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </div>
                    {meeting.hasAttachment && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 rounded-lg font-bold border-primary/20 hover:bg-primary/5 hover:text-primary"
                      >
                        <Download className="h-4 w-4" />
                        {t("Download PDF", "PDF ડાઉનલોડ કરો")}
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
                  ),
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

          {paginatedMeetings.length === 0 && (
            <div className="text-center py-20 bg-white/50 dark:bg-card/50 rounded-2xl border border-dashed border-border mt-10">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
              <p className="text-muted-foreground font-bold">
                {t(
                  "No meeting reports found matching your criteria.",
                  "તમારા માપદંડ મુજબ કોઈ બેઠક અહેવાલ મળ્યો નથી.",
                )}
              </p>
              <Button
                variant="link"
                onClick={() => {
                  setFilters({
                    year: "all",
                    venue: "all",
                    type: "all",
                    status: "all",
                  });
                  setSearchQuery("");
                }}
                className="text-primary font-bold mt-2"
              >
                {t("Clear all filters", "બધા ફિલ્ટર દૂર કરો")}
              </Button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
