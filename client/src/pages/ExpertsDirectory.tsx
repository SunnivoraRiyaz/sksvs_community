import { useState, useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  GraduationCap, 
  Briefcase, 
  Star, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Droplet, 
  ChevronLeft, 
  ChevronRight,
  Search,
  Calendar,
  Tag,
  Activity,
  Droplets
} from "lucide-react";
import { useLanguage } from "@/lib/language";

interface Expert {
  id: string;
  personal: {
    fullName: string;
    identity?: string;
    gender: string;
    maritalStatus: string;
    city: string;
    contactNo: string;
    email: string;
    bloodGroup: string;
    currentAddress: string;
    permanentAddress: string;
  };
  education: {
    highestQualification: string;
    passOutYear: string;
    institution: string;
  };
  occupation: {
    profession: string;
    designation: string;
    company: string;
  };
  expertise: {
    category: string;
    area: string;
    description: string;
    contactSituation: string;
    contactTimings: string;
    contactSource: string;
    notes?: string;
  };
}

const experts: Expert[] = [
  {
    id: "1",
    personal: {
      fullName: "Riyaz Ahmed Sunnivora",
      identity: "IT Professional",
      gender: "Male",
      maritalStatus: "Unmarried",
      city: "Jetpur",
      contactNo: "+91 88 66 22 7240",
      email: "riyaza2111@gmail.com",
      bloodGroup: "O+",
      currentAddress: "F-108, Classic Homes, Sarkhej Road, Nr.Ambar Tower, Ahmedabad-380055",
      permanentAddress: "Gondal Gate, Haweli Road, Nr. Madina Masjid, Jetpur-360370",
    },
    education: {
      highestQualification: "M.Sc.IT with CA",
      passOutYear: "2020",
      institution: "Atmiya University-Rajkot",
    },
    occupation: {
      profession: "Web Developer/CRM Admin",
      designation: "Backend Developer cum Data Management Officer",
      company: "MHC",
    },
    expertise: {
      category: "IT",
      area: "Information Technology, Web Development, Education",
      description: "Provides expertise in Information Technology, Web Development, and Computer Science education, focusing on practical skills and modern technologies.",
      contactSituation: "For inquiries related to IT corporate services or guidance about Computer relevant studies",
      contactTimings: "Sat-Sun: After 10 AM Anytime",
      contactSource: "Phone, Email, WhatsApp, LinkedIn",
      notes: "",
    },
  },
  {
    id: "2",
    personal: {
      fullName: "Sunnivora AdilBhai SalimBhai",
      identity: "Businessman",
      gender: "Male",
      maritalStatus: "Married",
      city: "Jetpur",
      contactNo: "+91 95108 97108",
      email: "",
      bloodGroup: "A+",
      currentAddress: "Gondal Darwaja, Ambli Sheri, Vorawad, Jetpur-360 370",
      permanentAddress: "Same as Current Address",
    },
    education: {
      highestQualification: "MBA (Till 2nd Year)",
      passOutYear: "2015",
      institution: "C.L. College-Junagadh",
    },
    occupation: {
      profession: "Business",
      designation: "Footware Shop Owner",
      company: "Teen Ekka Shoes",
    },
    expertise: {
      category: "Business",
      area: "Footware Business related knowledge",
      description: "Provides expert support for business and social service–related activities.",
      contactSituation: "For any kind of socail activity and help",
      contactTimings: "Mon-Fri: 11 AM - 6 PM, Sat: 11 AM - 2 PM",
      contactSource: "Phone, By Shop Visit",
      notes: "",
    },
  },
  {
    id: "3",
    personal: {
      fullName: "Firoz Ismail Sunnivora",
      identity: "Maintenance Officer",
      gender: "Male",
      maritalStatus: "Married",
      city: "Jetpur",
      contactNo: "+91 98257 67267",
      email: "fantastic.firoz@gmail.com",
      bloodGroup: "B+",
      currentAddress: "Gondal Darvaja, Nr. Madina Masjid Tower, Jetpur-360370",
      permanentAddress: "Same as Current Address",
    },
    education: {
      highestQualification: "B.Com",
      passOutYear: "2007",
      institution: "G.K & C.K. Bosamia College-Jetpur",
    },
    occupation: {
      profession: "Management",
      designation: "Department Incharge",
      company: "N.M. Virani/WolkHardt Hospital-Rajkot",
    },
    expertise: {
      category: "Management",
      area: "Health Care, Documentation",
      description: "Knowledge of Health Care industry, Good at documentation creation.",
      contactSituation: "For Health Care & Legal Correspondence",
      contactTimings: "Mon-Sun: 09:00 AM - 10:30 PM",
      contactSource: "Phone, Email",
      notes: "",
    },
  },
  {
    id: "4",
    personal: {
      fullName: "Dr. Imran Shahzad Sunnivora",
      identity: "Dental Surgeon + Hafiz_Ae_Qur'an",
      gender: "Male",
      maritalStatus: "Married",
      city: "Jetpur",
      contactNo: "+91 97 2400 2400",
      email: "",
      bloodGroup: "AB+",
      currentAddress: "Boot House, Bhadreshvar Street, Gondal Darvaja, Jetpur-360 370",
      permanentAddress: "Same as Current Address",
    },
    education: {
      highestQualification: "B.D.S (Bechelor Of Dental Surgery)",
      passOutYear: "2013",
      institution: "S.N. Institiute Of Dental Science-Gulbarga",
    },
    occupation: {
      profession: "Dental Clinic",
      designation: "Dentist",
      company: "Btrisi Dental Clinic",
    },
    expertise: {
      category: "Medical",
      area: "Maqtab Guidance, Hifz Guidance, Education Guidance",
      description: "Capable of providing structured guidance in Deeni (Islamic) and general education, with a clear understanding of current essential elements and present-day requirements.",
      contactSituation: "For reliable guidance in education and assists in addressing and resolving dental health concerns",
      contactTimings: "07-10 AM & 10-11 PM",
      contactSource: "Phone, In Person",
      notes: "",
    },
  },
  {
    id: "5",
    personal: {
      fullName: "Salamn A. Majid Sunnivora",
      identity: "Dental Surgeon + Hafiz_Ae_Qur'an",
      gender: "Male",
      maritalStatus: "Married",
      city: "Jetpur",
      contactNo: "+91 97 2400 2400",
      email: "",
      bloodGroup: "AB+",
      currentAddress: "Boot House, Bhadreshvar Street, Gondal Darvaja, Jetpur-360 370",
      permanentAddress: "Same as Current Address",
    },
    education: {
      highestQualification: "B.D.S (Bechelor Of Dental Surgery)",
      passOutYear: "2013",
      institution: "S.N. Institiute Of Dental Science-Gulbarga",
    },
    occupation: {
      profession: "Dental Clinic",
      designation: "Dentist",
      company: "Btrisi Dental Clinic",
    },
    expertise: {
      category: "Medical",
      area: "Maqtab Guidance, Hifz Guidance, Education Guidance",
      description: "Capable of providing structured guidance in Deeni (Islamic) and general education, with a clear understanding of current essential elements and present-day requirements.",
      contactSituation: "For reliable guidance in education and assists in addressing and resolving dental health concerns",
      contactTimings: "07-10 AM & 10-11 PM",
      contactSource: "Phone, In Person",
      notes: "",
    },
  },
  {
    id: "6",
    personal: {
      fullName: "Nilofar AfzalBhai Sunnivora",
      identity: "Dental Surgeon + Hafiz_Ae_Qur'an",
      gender: "Female",
      maritalStatus: "Unmarried",
      city: "Jetpur",
      contactNo: "+91 97 2400 2400",
      email: "",
      bloodGroup: "AB+",
      currentAddress: "Boot House, Bhadreshvar Street, Gondal Darvaja, Jetpur-360 370",
      permanentAddress: "Same as Current Address",
    },
    education: {
      highestQualification: "B.D.S (Bechelor Of Dental Surgery)",
      passOutYear: "2013",
      institution: "S.N. Institiute Of Dental Science-Gulbarga",
    },
    occupation: {
      profession: "Dental Clinic",
      designation: "Dentist",
      company: "Btrisi Dental Clinic",
    },
    expertise: {
      category: "Medical",
      area: "Maqtab Guidance, Hifz Guidance, Education Guidance",
      description: "Capable of providing structured guidance in Deeni (Islamic) and general education, with a clear understanding of current essential elements and present-day requirements.",
      contactSituation: "For reliable guidance in education and assists in addressing and resolving dental health concerns",
      contactTimings: "07-10 AM & 10-11 PM",
      contactSource: "Phone, In Person",
      notes: "",
    },
  },
  {
    id: "7",
    personal: {
      fullName: "Sunnivora Sahil Arifbhai",
      identity: "Dental Surgeon + Hafiz_Ae_Qur'an",
      gender: "Male",
      maritalStatus: "Married",
      city: "Jetpur",
      contactNo: "+91 97 2400 2400",
      email: "",
      bloodGroup: "AB+",
      currentAddress: "Boot House, Bhadreshvar Street, Gondal Darvaja, Jetpur-360 370",
      permanentAddress: "Same as Current Address",
    },
    education: {
      highestQualification: "B.D.S (Bechelor Of Dental Surgery)",
      passOutYear: "2013",
      institution: "S.N. Institiute Of Dental Science-Gulbarga",
    },
    occupation: {
      profession: "Dental Clinic",
      designation: "Dentist",
      company: "Btrisi Dental Clinic",
    },
    expertise: {
      category: "Medical",
      area: "Maqtab Guidance, Hifz Guidance, Education Guidance",
      description: "Capable of providing structured guidance in Deeni (Islamic) and general education, with a clear understanding of current essential elements and present-day requirements.",
      contactSituation: "For reliable guidance in education and assists in addressing and resolving dental health concerns",
      contactTimings: "07-10 AM & 10-11 PM",
      contactSource: "Phone, In Person",
      notes: "",
    },
  },
  {
    id: "8",
    personal: {
      fullName: "Atik Aminbhai Sunnivora",
      identity: "Dental Surgeon + Hafiz_Ae_Qur'an",
      gender: "Male",
      maritalStatus: "Married",
      city: "Jetpur",
      contactNo: "+91 97 2400 2400",
      email: "",
      bloodGroup: "AB+",
      currentAddress: "Boot House, Bhadreshvar Street, Gondal Darvaja, Jetpur-360 370",
      permanentAddress: "Same as Current Address",
    },
    education: {
      highestQualification: "B.D.S (Bechelor Of Dental Surgery)",
      passOutYear: "2013",
      institution: "S.N. Institiute Of Dental Science-Gulbarga",
    },
    occupation: {
      profession: "Dental Clinic",
      designation: "Dentist",
      company: "Btrisi Dental Clinic",
    },
    expertise: {
      category: "Medical",
      area: "Maqtab Guidance, Hifz Guidance, Education Guidance",
      description: "Capable of providing structured guidance in Deeni (Islamic) and general education, with a clear understanding of current essential elements and present-day requirements.",
      contactSituation: "For reliable guidance in education and assists in addressing and resolving dental health concerns",
      contactTimings: "07-10 AM & 10-11 PM",
      contactSource: "Phone, In Person",
      notes: "",
    },
  },
  {
    id: "9",
    personal: {
      fullName: "Sabina Atik Sunnivora",
      identity: "Dental Surgeon + Hafiz_Ae_Qur'an",
      gender: "Female",
      maritalStatus: "Married",
      city: "Jetpur",
      contactNo: "+91 97 2400 2400",
      email: "",
      bloodGroup: "AB+",
      currentAddress: "Boot House, Bhadreshvar Street, Gondal Darvaja, Jetpur-360 370",
      permanentAddress: "Same as Current Address",
    },
    education: {
      highestQualification: "B.D.S (Bechelor Of Dental Surgery)",
      passOutYear: "2013",
      institution: "S.N. Institiute Of Dental Science-Gulbarga",
    },
    occupation: {
      profession: "Dental Clinic",
      designation: "Dentist",
      company: "Btrisi Dental Clinic",
    },
    expertise: {
      category: "Medical",
      area: "Maqtab Guidance, Hifz Guidance, Education Guidance",
      description: "Capable of providing structured guidance in Deeni (Islamic) and general education, with a clear understanding of current essential elements and present-day requirements.",
      contactSituation: "For reliable guidance in education and assists in addressing and resolving dental health concerns",
      contactTimings: "07-10 AM & 10-11 PM",
      contactSource: "Phone, In Person",
      notes: "",
    },
  },
  {
    id: "10",
    personal: {
      fullName: "Shaikh Gufran Ibrahimbhai",
      identity: "Dental Surgeon + Hafiz_Ae_Qur'an",
      gender: "Male",
      maritalStatus: "Married",
      city: "Jetpur",
      contactNo: "+91 97 2400 2400",
      email: "",
      bloodGroup: "AB+",
      currentAddress: "Boot House, Bhadreshvar Street, Gondal Darvaja, Jetpur-360 370",
      permanentAddress: "Same as Current Address",
    },
    education: {
      highestQualification: "B.D.S (Bechelor Of Dental Surgery)",
      passOutYear: "2013",
      institution: "S.N. Institiute Of Dental Science-Gulbarga",
    },
    occupation: {
      profession: "Dental Clinic",
      designation: "Dentist",
      company: "Btrisi Dental Clinic",
    },
    expertise: {
      category: "Medical",
      area: "Maqtab Guidance, Hifz Guidance, Education Guidance",
      description: "Capable of providing structured guidance in Deeni (Islamic) and general education, with a clear understanding of current essential elements and present-day requirements.",
      contactSituation: "For reliable guidance in education and assists in addressing and resolving dental health concerns",
      contactTimings: "07-10 AM & 10-11 PM",
      contactSource: "Phone, In Person",
      notes: "",
    },
  },
];

const categories = ["All", "Medical", "Legal", "Management", "Educational", "Business", "IT", "Religious", "Social Service"];
const cities = ["All", "Jetpur", "Mangrol", "Junagadh", "Veraval", "Una", "Diu", "Delwada", "Patan", "Others"];
const bloodGroups = ["All", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const genders = ["All", "Male", "Female"];

export default function ExpertsDirectory() {
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [cityFilter, setCityFilter] = useState("All");
  const [bloodGroupFilter, setBloodGroupFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredExperts = experts.filter((expert) => {
    if (categoryFilter !== "All" && expert.expertise.category !== categoryFilter) return false;
    if (cityFilter !== "All" && expert.personal.city !== cityFilter) return false;
    if (bloodGroupFilter !== "All" && expert.personal.bloodGroup !== bloodGroupFilter) return false;
    if (genderFilter !== "All" && expert.personal.gender !== genderFilter) return false;

    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();

      const searchableText = `
        ${expert.personal.fullName}
        ${expert.personal.identity}
        ${expert.personal.city}
        ${expert.occupation.profession}
        ${expert.occupation.designation}
        ${expert.occupation.company}
        ${expert.expertise.area}
        ${expert.expertise.description}
      `.toLowerCase();

      if (!searchableText.includes(query)) return false;
    }

    return true;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredExperts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedExperts = filteredExperts.slice(startIndex, startIndex + itemsPerPage);

  const resetFilters = () => {
    setCategoryFilter("All");
    setCityFilter("All");
    setBloodGroupFilter("All");
    setGenderFilter("All");
    setSearchQuery("");
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { t } = useLanguage();
  return (
    <Layout>
      {/* <section className="relative pattern-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Community Experts Directory
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Find the right professional from our community. Connect with Doctors, Engineers, Educators, and Business experts.
            </p>
          </div>
        </div>
      </section> */}

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-primary dark:bg-black z-0" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-accent/20 z-10" />
        <div className="absolute inset-0 pattern-bg opacity-10 z-20" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 z-30">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl lg:text-6xl font-bold text-white mb-6">
              {t("Community Experts Directory", "સમુદાય નિષ્ણાતોની ડિરેક્ટરી")}
            </h1>
            <div className="h-1.5 w-24 bg-accent mx-auto mb-6 rounded-full shadow-lg" />
            <p className="text-xl text-white/90 leading-relaxed">
              {t("Find the right professional from our community. Connect with Doctors, Engineers, Educators, and Business experts.", "અમારા સમુદાયમાંથી યોગ્ય વ્યાવસાયિક શોધો. ડૉક્ટરો, એન્જિનિયરો, શિક્ષકો અને વ્યવસાય નિષ્ણાતો સાથે જોડાઓMeetinf.")}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* SEARCH & FILTER SECTION (STABLE) */}
          <div className="rounded-2xl p-6 mb-10 shadow-navy border border-accent/20 bg-white dark:bg-card">
            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-accent" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, profession, expertise, city..."
                className="w-full pl-11 pr-4 py-3 bg-white dark:bg-primary border border-accent/30 rounded-md text-sm text-foreground focus:ring-2 focus:ring-accent outline-none placeholder:text-muted-foreground"
              />
            </div>

            {/* Filters Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Category Filter */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-1.5 tracking-wider">
                  <Tag className="h-3 w-3" /> Expertise
                </label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full bg-white dark:bg-primary border border-accent/30 rounded-md px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent transition-all"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat === "All" ? "All Categories" : cat}</option>
                  ))}
                </select>
              </div>

              {/* City Filter */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-1.5 tracking-wider">
                  <MapPin className="h-3 w-3" /> City
                </label>
                <select
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="w-full bg-white dark:bg-primary border border-accent/30 rounded-md px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent transition-all"
                >
                  {cities.map(city => (
                    <option key={city} value={city}>{city === "All" ? "All Cities" : city}</option>
                  ))}
                </select>
              </div>

              {/* Blood Group Filter */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-1.5 tracking-wider">
                  <Droplets className="h-3 w-3 text-red-500" /> Blood Group
                </label>
                <select
                  value={bloodGroupFilter}
                  onChange={(e) => setBloodGroupFilter(e.target.value)}
                  className="w-full bg-white dark:bg-primary border border-accent/30 rounded-md px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent transition-all"
                >
                  {bloodGroups.map(bg => (
                    <option key={bg} value={bg}>{bg === "All" ? "All Blood Groups" : bg}</option>
                  ))}
                </select>
              </div>

              {/* Gender Filter */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-1.5 tracking-wider">
                  <User className="h-3 w-3" /> Gender
                </label>
                <select
                  value={genderFilter}
                  onChange={(e) => setGenderFilter(e.target.value)}
                  className="w-full bg-white dark:bg-primary border border-accent/30 rounded-md px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent transition-all"
                >
                  {genders.map(g => (
                    <option key={g} value={g}>{g === "All" ? "All Genders" : g}</option>
                  ))}
                </select>
              </div>

              {/* Reset Button */}
              <div className="flex items-end">
                <Button
                  variant="outline"
                  onClick={resetFilters}
                  className="w-full h-[38px] rounded-md font-bold border-accent/30 text-accent hover:bg-accent hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Droplet className="h-4 w-4 rotate-180" />
                  {t("Reset", "રીસેટ")}
                </Button>
              </div>
            </div>
          </div>

          <p className="text-muted-foreground mb-6 font-bold">
            Showing {filteredExperts.length} Profile{filteredExperts.length !== 1 ? "s" : ""}
          </p>

          <div className="space-y-6">
            {paginatedExperts.map((expert) => (
              <Card key={expert.id} className="border-0 shadow-lg overflow-hidden" data-testid={`card-expert-${expert.id}`}>
                <CardContent className="p-0">
                  <div className="bg-primary p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                        <User className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="font-serif text-xl font-bold text-white">
                            {expert.personal.fullName}
                          </h3>
                          <Badge variant="secondary" className="bg-accent text-accent-foreground">
                            {expert.expertise.category}
                          </Badge>
                        </div>
                        {expert.personal.identity && (
                          <p className="text-white/80 text-sm">{expert.personal.identity}</p>
                        )}
                        <p className="text-white/90">{expert.occupation.designation} at {expert.occupation.company}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Droplet className="h-4 w-4 text-white/70" />
                        <span className="text-white font-medium">{expert.personal.bloodGroup}</span>
                      </div>
                    </div>
                  </div>

                  <Tabs defaultValue="personal" className="p-4 sm:p-6">
                    <TabsList className="grid grid-cols-4 w-full max-w-lg mb-6">
                      <TabsTrigger value="personal" className="text-xs sm:text-sm">
                        <User className="h-4 w-4 sm:mr-2" />
                        <span className="hidden sm:inline">Personal</span>
                      </TabsTrigger>
                      <TabsTrigger value="education" className="text-xs sm:text-sm">
                        <GraduationCap className="h-4 w-4 sm:mr-2" />
                        <span className="hidden sm:inline">Education</span>
                      </TabsTrigger>
                      <TabsTrigger value="occupation" className="text-xs sm:text-sm">
                        <Briefcase className="h-4 w-4 sm:mr-2" />
                        <span className="hidden sm:inline">Occupation</span>
                      </TabsTrigger>
                      <TabsTrigger value="expertise" className="text-xs sm:text-sm">
                        <Star className="h-4 w-4 sm:mr-2" />
                        <span className="hidden sm:inline">Expertise</span>
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="personal" className="space-y-4">
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <InfoItem label="Gender" value={expert.personal.gender} />
                        <InfoItem label="Marital Status" value={expert.personal.maritalStatus} />
                        <InfoItem label="City" value={expert.personal.city} icon={<MapPin className="h-4 w-4" />} />
                        <InfoItem label="Contact" value={expert.personal.contactNo} icon={<Phone className="h-4 w-4" />} />
                        <InfoItem label="Email" value={expert.personal.email} icon={<Mail className="h-4 w-4" />} />
                        <InfoItem label="Blood Group" value={expert.personal.bloodGroup} icon={<Droplet className="h-4 w-4" />} />
                      </div>
                      <div className="pt-4 border-t border-border space-y-3">
                        <div>
                          <span className="text-xs text-muted-foreground uppercase tracking-wide">Current Address</span>
                          <p className="text-sm mt-1">{expert.personal.currentAddress}</p>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground uppercase tracking-wide">Permanent Address</span>
                          <p className="text-sm mt-1">{expert.personal.permanentAddress}</p>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="education" className="space-y-4">
                      <div className="grid sm:grid-cols-3 gap-4">
                        <InfoItem label="Highest Qualification" value={expert.education.highestQualification} />
                        <InfoItem label="Pass Out Year" value={expert.education.passOutYear} />
                        <InfoItem label="Institution" value={expert.education.institution} />
                      </div>
                    </TabsContent>

                    <TabsContent value="occupation" className="space-y-4">
                      <div className="grid sm:grid-cols-3 gap-4">
                        <InfoItem label="Profession" value={expert.occupation.profession} />
                        <InfoItem label="Designation" value={expert.occupation.designation} />
                        <InfoItem label="Company/Organization" value={expert.occupation.company} />
                      </div>
                    </TabsContent>

                    <TabsContent value="expertise" className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <InfoItem label="Area of Expertise" value={expert.expertise.area} />
                        <InfoItem label="Contact Timings" value={expert.expertise.contactTimings} icon={<Clock className="h-4 w-4" />} />
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground uppercase tracking-wide">Description</span>
                        <p className="text-sm mt-1">{expert.expertise.description}</p>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-border">
                        <InfoItem label="When to Contact" value={expert.expertise.contactSituation} />
                        <InfoItem label="Contact Source" value={expert.expertise.contactSource} />
                      </div>
                      {expert.expertise.notes && (
                        <div className="bg-accent/10 rounded-lg p-4">
                          <span className="text-xs font-medium text-accent-foreground uppercase tracking-wide">Note</span>
                          <p className="text-sm mt-1">{expert.expertise.notes}</p>
                        </div>
                      )}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredExperts.length > itemsPerPage && (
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

          {filteredExperts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No experts found matching your filters.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}

function InfoItem({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div>
      <span className="text-xs text-muted-foreground uppercase tracking-wide">{label}</span>
      <div className="flex items-center gap-2 mt-1">
        {icon && <span className="text-muted-foreground">{icon}</span>}
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}
