import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, GraduationCap, Briefcase, Star, Phone, Mail, MapPin, Clock, Droplet } from "lucide-react";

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
      fullName: "Dr. Farhan Ahmed Patel",
      identity: "Cardiologist",
      gender: "Male",
      maritalStatus: "Married",
      city: "Rajkot",
      contactNo: "+91 98765 12345",
      email: "dr.farhan@healthcare.com",
      bloodGroup: "O+",
      currentAddress: "205, Heart Care Hospital, Race Course Road, Rajkot",
      permanentAddress: "15, Green Valley Society, Kalavad Road, Rajkot - 360005",
    },
    education: {
      highestQualification: "MD (Cardiology), DM",
      passOutYear: "2010",
      institution: "AIIMS, New Delhi",
    },
    occupation: {
      profession: "Doctor",
      designation: "Senior Cardiologist & HOD",
      company: "Heart Care Hospital, Rajkot",
    },
    expertise: {
      category: "Medical",
      area: "Cardiology & Heart Diseases",
      description: "Specializing in interventional cardiology, angioplasty, and heart failure management. Over 15 years of experience in treating complex cardiac conditions.",
      contactSituation: "For heart-related medical consultations and emergencies",
      contactTimings: "Mon-Sat: 10 AM - 2 PM, 5 PM - 8 PM",
      contactSource: "Phone, Email, Hospital Visit",
      notes: "Available for community members at discounted consultation fees",
    },
  },
  {
    id: "2",
    personal: {
      fullName: "Advocate Salma Khatun Desai",
      gender: "Female",
      maritalStatus: "Married",
      city: "Ahmedabad",
      contactNo: "+91 94265 78901",
      email: "advocate.salma@legalfirm.com",
      bloodGroup: "A+",
      currentAddress: "Floor 4, Justice Tower, SG Highway, Ahmedabad",
      permanentAddress: "B-42, Gulbai Tekra, Ahmedabad - 380006",
    },
    education: {
      highestQualification: "LLB, LLM (Family Law)",
      passOutYear: "2008",
      institution: "Gujarat National Law University",
    },
    occupation: {
      profession: "Advocate",
      designation: "Senior Partner",
      company: "Desai & Associates Law Firm",
    },
    expertise: {
      category: "Legal",
      area: "Family Law & Property Disputes",
      description: "Expert in family law matters including marriage, divorce, maintenance, and inheritance. Also handles property disputes and civil litigation.",
      contactSituation: "For legal advice on family matters, property issues, and civil disputes",
      contactTimings: "Mon-Fri: 11 AM - 6 PM, Sat: 11 AM - 2 PM",
      contactSource: "Phone, Email, Office Appointment",
      notes: "First consultation free for SKSVS members",
    },
  },
  {
    id: "3",
    personal: {
      fullName: "Prof. Imran Hussain Vohra",
      identity: "Educationist",
      gender: "Male",
      maritalStatus: "Married",
      city: "Junagadh",
      contactNo: "+91 97123 45678",
      email: "prof.imran@education.ac.in",
      bloodGroup: "B+",
      currentAddress: "Department of Physics, Gujarat University, Junagadh Campus",
      permanentAddress: "23, Teacher's Colony, Girnar Road, Junagadh - 362001",
    },
    education: {
      highestQualification: "PhD (Physics), M.Sc",
      passOutYear: "2005",
      institution: "IIT Bombay",
    },
    occupation: {
      profession: "Professor",
      designation: "Head of Department - Physics",
      company: "Gujarat University, Junagadh Campus",
    },
    expertise: {
      category: "Educational",
      area: "Academic Guidance & Career Counseling",
      description: "Provides guidance for students pursuing science education, helps with university admissions, and offers career counseling for STEM fields.",
      contactSituation: "For academic guidance, career counseling, and educational mentorship",
      contactTimings: "Tue-Thu: 4 PM - 7 PM, Weekends by appointment",
      contactSource: "Phone, Email, University Office",
      notes: "Conducts free monthly workshops for community students",
    },
  },
  {
    id: "4",
    personal: {
      fullName: "Rashid Bhai Merchant",
      gender: "Male",
      maritalStatus: "Married",
      city: "Surat",
      contactNo: "+91 98255 67890",
      email: "rashid@techsolutions.in",
      bloodGroup: "AB+",
      currentAddress: "Tech Park, Ring Road, Surat - 395002",
      permanentAddress: "Villa 12, Diamond City, Vesu, Surat - 395007",
    },
    education: {
      highestQualification: "B.Tech (Computer Science), MBA",
      passOutYear: "2012",
      institution: "NIT Surat, IIM Ahmedabad",
    },
    occupation: {
      profession: "Entrepreneur",
      designation: "Founder & CEO",
      company: "TechSolutions India Pvt Ltd",
    },
    expertise: {
      category: "IT",
      area: "Software Development & Digital Transformation",
      description: "Expertise in building digital solutions for businesses. Helps startups and SMEs with technology strategy, software development, and digital marketing.",
      contactSituation: "For technology consulting, startup mentoring, and business digitalization",
      contactTimings: "Mon-Fri: 2 PM - 6 PM",
      contactSource: "Email, LinkedIn, Office Meeting",
      notes: "Offers internships and job opportunities for community youth",
    },
  },
];

const categories = ["All", "Medical", "Legal", "Educational", "Business", "IT", "Social"];
const cities = ["All", "Rajkot", "Ahmedabad", "Junagadh", "Surat", "Jamnagar", "Bhavnagar"];
const bloodGroups = ["All", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const genders = ["All", "Male", "Female"];

export default function ExpertsDirectory() {
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [cityFilter, setCityFilter] = useState("All");
  const [bloodGroupFilter, setBloodGroupFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("All");

  const filteredExperts = experts.filter((expert) => {
    if (categoryFilter !== "All" && expert.expertise.category !== categoryFilter) return false;
    if (cityFilter !== "All" && expert.personal.city !== cityFilter) return false;
    if (bloodGroupFilter !== "All" && expert.personal.bloodGroup !== bloodGroupFilter) return false;
    if (genderFilter !== "All" && expert.personal.gender !== genderFilter) return false;
    return true;
  });

  return (
    <Layout>
      <section className="relative pattern-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Community Experts Directory
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Find the right professional from our community. Connect with doctors, lawyers, educators, and business experts.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 bg-muted/50 border-b border-border sticky top-16 lg:top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger data-testid="filter-category">
                <SelectValue placeholder="Expertise Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat === "All" ? "All Categories" : cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={cityFilter} onValueChange={setCityFilter}>
              <SelectTrigger data-testid="filter-city">
                <SelectValue placeholder="City" />
              </SelectTrigger>
              <SelectContent>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>{city === "All" ? "All Cities" : city}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={bloodGroupFilter} onValueChange={setBloodGroupFilter}>
              <SelectTrigger data-testid="filter-blood-group">
                <SelectValue placeholder="Blood Group" />
              </SelectTrigger>
              <SelectContent>
                {bloodGroups.map((bg) => (
                  <SelectItem key={bg} value={bg}>{bg === "All" ? "All Blood Groups" : bg}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={genderFilter} onValueChange={setGenderFilter}>
              <SelectTrigger data-testid="filter-gender">
                <SelectValue placeholder="Gender" />
              </SelectTrigger>
              <SelectContent>
                {genders.map((g) => (
                  <SelectItem key={g} value={g}>{g === "All" ? "All Genders" : g}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-muted-foreground mb-6">
            Showing {filteredExperts.length} expert{filteredExperts.length !== 1 ? "s" : ""}
          </p>

          <div className="space-y-6">
            {filteredExperts.map((expert) => (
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
