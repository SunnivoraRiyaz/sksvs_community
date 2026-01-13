import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import { useLanguage } from "@/lib/language";

interface LeaderProfile {
  name: string;
  designation: string;
  description: string;
  quote: string;
  initials: string;
}

const leaders: LeaderProfile[] = [
  {
    name: "Mohammad Yusuf Patel",
    designation: "President",
    description: "A visionary leader with over 25 years of community service. Has spearheaded numerous educational and healthcare initiatives.",
    quote: "Together we rise, together we prosper. Our strength lies in our unity.",
    initials: "MYP",
  },
  {
    name: "Ahmed Hussain Desai",
    designation: "Vice-President",
    description: "Instrumental in expanding SKSVS presence across 15 new cities in the past decade. Champion of youth engagement programs.",
    quote: "The youth of today are the leaders of tomorrow. We must invest in their future.",
    initials: "AHD",
  },
  {
    name: "Ismail Bhai Mehta",
    designation: "Secretary",
    description: "Manages organizational affairs with precision and dedication. Key architect of the digital transformation initiative.",
    quote: "Transparency and communication are the pillars of trust.",
    initials: "IBM",
  },
  {
    name: "Rashid Khan Vohra",
    designation: "Treasurer",
    description: "Ensures financial integrity and accountability. Has implemented robust systems for transparent fund management.",
    quote: "Every contribution, no matter how small, creates ripples of change.",
    initials: "RKV",
  },
  {
    name: "Salim Bhai Jivani",
    designation: "Coordinator - Education",
    description: "Leads scholarship programs and educational guidance initiatives. Connected over 500 students with mentors.",
    quote: "Education is the most powerful tool for transformation.",
    initials: "SBJ",
  },
  {
    name: "Habib Merchant",
    designation: "Coordinator - Healthcare",
    description: "Organizes health camps and facilitates medical assistance. Built a network of 200+ healthcare professionals.",
    quote: "Health is wealth - we ensure no community member suffers alone.",
    initials: "HM",
  },
  {
    name: "Altaf Hussain Sheikh",
    designation: "Coordinator - Welfare",
    description: "Oversees welfare programs and emergency assistance. Available 24/7 for community members in need.",
    quote: "Service to humanity is the greatest service.",
    initials: "AHS",
  },
  {
    name: "Zakir Bhai Rangwala",
    designation: "Vigilance Officer",
    description: "Ensures adherence to community guidelines and ethical standards. Mediates disputes with wisdom and fairness.",
    quote: "Justice must be swift, fair, and compassionate.",
    initials: "ZBR",
  },
];

function LeaderCard({ leader, index }: { leader: LeaderProfile; index: number }) {
  const isEven = index % 2 === 0;
  
  return (
    <Card 
      className="card-hover border-0 shadow-lg overflow-hidden" 
      data-testid={`card-leader-${leader.designation.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <CardContent className="p-0">
        <div className={`h-2 ${isEven ? 'bg-primary' : 'bg-accent'}`} />
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 ${
              isEven ? 'bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground'
            }`}>
              <span className="font-serif font-bold text-lg">{leader.initials}</span>
            </div>
            <div className="flex-1 min-w-0">
              <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium mb-2 ${
                isEven ? 'bg-primary/10 text-primary' : 'bg-accent/20 text-accent-foreground'
              }`}>
                {leader.designation}
              </span>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                {leader.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {leader.description}
              </p>
              <div className="flex items-start gap-2 bg-muted/50 rounded-lg p-3">
                <Quote className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                <p className="text-sm italic text-muted-foreground">
                  "{leader.quote}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Leadership() {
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
              {t("Community Leadership", "સમુદાય નેતૃત્વ")}
            </h1>
            <div className="h-1.5 w-24 bg-accent mx-auto mb-6 rounded-full shadow-lg" />
            <p className="text-xl text-white/90 leading-relaxed">
              {t("Meet the dedicated individuals who guide our community with wisdom, integrity, and a vision for collective prosperity.", "સમજદાર, પ્રામાણિકતા અને સામૂહિક સમૃદ્ધિ માટેના વિઝન સાથે આપણા સમુદાયને માર્ગદર્શન આપનારા સમર્પિત વ્યક્તિઓને મળો.")}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {leaders.map((leader, index) => (
              <LeaderCard key={leader.name} leader={leader} index={index} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
