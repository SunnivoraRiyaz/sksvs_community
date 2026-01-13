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
    name: "Janab Vora Haji Maqsud Bhai Haji Nurmohammad",
    designation: "President",
    description: "A visionary leader with over sevral years of community service. Has spearheaded numerous educational and healthcare initiatives.",
    quote: "Together we rise, together we prosper. Our strength lies in our unity.",
    initials: "SKSVS",
  },
  {
    name: "Janab Vora Haji Ilyas Bhai Haji Ismail",
    designation: "Vice-President",
    description: "Instrumental in expanding SKSVS presence across 8 new cities in the past decade. Champion of youth engagement programs.",
    quote: "Transparency and communication are the pillars of trust.",
    initials: "SKSVS",
  },
  {
    name: "Janab Vora A.Rahman Bhai Haji M.Umar",
    designation: "Secretary",
    description: "Manages organizational affairs with precision and dedication. Key architect of the digital transformation initiative.",
    quote: "The youth of today are the leaders of tomorrow. We must invest in their future.",
    initials: "SKSVS",
  },
  {
    name: "Janab Vora Mufti A.Matin Sahab Haji A.Gani",
    designation: "Joint Secretary",
    description: "Ensures adherence to community guidelines and ethical standards. Mediates disputes with wisdom and fairness.",
    quote: "Service to humanity is the greatest service.",
    initials: "SKSVS",
  },
  {
    name: "Janab Vora Mufti Iqbal Sahab Haji Anwar Hussain",
    designation: "Treasurer",
    description: "Ensures financial integrity and accountability. Has implemented robust systems for transparent fund management.",
    quote: "Every contribution, no matter how small, creates ripples of change.",
    initials: "SKSVS",
  },
  {
    name: "Janab Vora Haji Ilyas Bhai Haji Ismail",
    designation: "Coordinator - Education",
    description: "Leads scholarship programs and educational guidance initiatives. Connected over 500 students with mentors.",
    quote: "Education is the most powerful tool for transformation.",
    initials: "SKSVS",
  },
  {
    name: "Janab Vora Haji Afzal Bhai Haji Ibrahim",
    designation: "Coordinator - Healthcare",
    description: "Organizes health camps and facilitates medical assistance. Built a network of 200+ healthcare professionals.",
    quote: "Health is wealth - we ensure no community member suffers alone.",
    initials: "SKSVS",
  },
  {
    name: "Janab Vora Mufti A.Matin Sahab Haji A.Gani",
    designation: "Coordinator - Welfare & Settlement",
    description: "Oversees welfare programs and emergency assistance. Available 24/7 for community members in need.",
    quote: "Justice must be swift, fair, and compassionate.",
    initials: "SKSVS",
  },
];

const leadersOfCities = [
  { name: "Haji M. Zuberbhai Ji Haji A. Istarbhai", city: "Veraval" },
  { name: "Molvi A. Hamidbhai Haji A. Ajizbhai", city: "Mangrol" },
  { name: "Haji Arifbhai M. Yusufbhai", city: "Junagadh" },
  { name: "Aminbhai Ismailbhai", city: "Jetpur" },
  { name: "Haji A. Shakurbhai Muhammedbhai", city: "Patan" },
  { name: "Haji A. Latifbhai Ibrahimji", city: "Una" },
  { name: "Imranbhai Pir Muhammedbhai", city: "Delwada" },
  { name: "Haji Imtiyazbhai M. Rafiqbhai", city: "Aurangabad" },
];

const cityWiseCoordinators = [
  { name: "Vora Maqsudbhai Haji Nurmuhammadbhai", city: "Veraval" },
  { name: "Vora Haji Ilyasbhai Haji Ismailbhai", city: "Una" },
  { name: "Vora A. Rahmanbhai Haji Mu. Umarbhai", city: "Veraval" },
  { name: "Vora Mufti Matin Sahab Haji A. Ganibhai", city: "Junagadh" },
  { name: "Vora Mufti Iqbal Sahab Haji Anwarhusainbhai", city: "Mangrol" },
  { name: "Vora Sarfarazbhai A. Gafarbhai", city: "Una" },
  { name: "Vora Imtiyazbhai Haji Mu. Rafiqbhai", city: "Junagadh" },
  { name: "Vora Haji Afzalbhai Haji Ibrahimbhai", city: "Jetpur" },
  { name: "Vora A. Shakurbhai Haji Mohammadbhai", city: "Patan" },
  { name: "Vora Haji Hanifbhai Ismailbhai", city: "Veraval" },
  { name: "Vora Molvi A. Hamidbhai Haji A. Azizbhai", city: "Mangrol" },
];

const generalMembersByCity: Record<string, string[]> = {
  Una: [
    "Vora Haji Ilyasbhai Haji Ismailbhai",
    "Vora Sarfarazbhai A. Gafarbhai",
    "Vora Maqsudbhai Haji A. Gafarbhai",
    "Vora Imtiyazbhai A. Ganibhai",
    "Vora Altafbhai A. Shakurbhai",
  ],
  Delvada: [
    "Vora Imranbhai Pir Muhammadbhai",
    "Vora Yaqubbhai A. Rahmanbhai",
  ],
  Veraval: [
    "Vora Maqsudbhai Haji Nurmuhammadbhai",
    "Vora A. Rahmanbhai Haji Mu. Umarbhai",
    "Vora Haji Zuberbhai Haji A. Sattarbhai",
    "Vora Haji Hanifbhai Ismailbhai",
    "Vora Hanifbhai Ibrahimbhai",
  ],
  Patan: [
    "Vora Haji A. Shakurbhai Haji Muhammadbhai",
    "Vora Zubairbhai Haji Mu. Umarbhai",
  ],
  Mangrol: [
    "Vora Mufti Iqbal Sahab Haji Anwarhusainbhai",
    "Vora Molvi A. Hamidbhai Haji A. Azizbhai",
    "Vora Rafiqbhai Haji Gulam Hussain",
    "Vora A. Khalidbhai Mu. Yusufbhai",
    "Vora Mu. Siddiqbhai A. Sattarbhai",
  ],
  Junagadh: [
    "Vora Mufti Matin Sahab Haji A. Ganibhai",
    "Vora Imtiyazbhai Haji Mu. Rafiqbhai",
    "Vora Haji A. Hakimbhai Haji A. Rahmanbhai",
    "Vora Haji A. Raufbhai Haji Yusufbhai",
    "Vora Shoebbhai Haji Abdullahbhai",
    "Vora Haji Abdullahbhai Haji A. Rahmanbhai",
    "Vora Molvi Asifbhai Haji Musarifbhai",
  ],
  Jetpur: [
    "Vora Haji Afzalbhai Haji Ibrahimbhai",
    "Vora Haji Arifbhai Haji Ibrahimbhai",
    "Vora Riyazbhai Hafiz Ahmedbhai",
    "Vora Atiqbhai Mo. Aminbhai",
    "Vora Salmanbhai Haji A. Majidbhai",
  ],
  Aurangabad: [
    "Vora Imtiyazbhai M. Rafiqbhai",
    "Vora Ashfaqbhai M. Yusufbhai",
  ],
};

const coordinatorSet = new Set(
  cityWiseCoordinators.map(
    (c) => `${c.name.toLowerCase()}|${c.city.toLowerCase()}`
  )
);



function LeaderCard({ leader, index }: { leader: LeaderProfile; index: number }) {
  const isEven = index % 2 === 0;
  
  return (
    <Card 
      className="card-hover border-0 shadow-lg overflow-hidden h-full" 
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {leaders.map((leader, index) => (
              <LeaderCard key={leader.name} leader={leader} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* LEFT TABLE */}
            <div className="rounded-xl shadow-lg overflow-hidden border border-primary/20">
              <div className="px-6 py-4 bg-primary text-primary-foreground">
                <h2 className="font-serif text-xl font-semibold">
                  Leader of the Cities
                </h2>
              </div>
              <table className="w-full text-sm">
                <thead className="bg-accent">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold text-accent-foreground uppercase text-xs tracking-wide">Person Name</th>
                    <th className="px-6 py-3 text-left font-semibold text-accent-foreground uppercase text-xs tracking-wide">City</th>
                  </tr>
                </thead>
                <tbody>
                  {leadersOfCities.map((row, index) => (
                    <tr key={index} className="border-t border-primary/10 hover:bg-primary/5 transition-colors">
                      <td className="px-6 py-3">{row.name}</td>
                      <td className="px-6 py-3">
                        <span className="inline-block rounded-full bg-accent/20 text-accent-foreground px-3 py-1 text-xs font-medium">
                          {row.city}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* RIGHT TABLE */}
            <div className="rounded-xl shadow-lg overflow-hidden border border-primary/20">
              <div className="px-6 py-4 bg-primary text-primary-foreground">
                <h2 className="font-serif text-xl font-semibold">
                  City Wise Executive Member
                </h2>
              </div>
              <table className="w-full text-sm">
                <thead className="bg-accent">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold text-accent-foreground uppercase text-xs tracking-wide">Person Name</th>
                    <th className="px-6 py-3 text-left font-semibold text-accent-foreground uppercase text-xs tracking-wide">City</th>
                  </tr>
                </thead>
                <tbody>
                  {cityWiseCoordinators.map((row, index) => (
                    <tr key={index} className="border-t border-primary/10 hover:bg-primary/5 transition-colors">
                      <td className="px-6 py-3">{row.name}</td>
                      <td className="px-6 py-3">
                        <span className="inline-block rounded-full bg-accent/20 text-accent-foreground px-3 py-1 text-xs font-medium">
                          {row.city}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* SECTION TITLE */}
          <div className="mb-10 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground">
              City-wise General & Executive Members
            </h2>
            <div className="h-1 w-24 bg-accent mx-auto mt-4 rounded-full" />
          </div>

          <div className="space-y-8">
            {Object.entries(generalMembersByCity).map(([city, members]) => (
              <div
                key={city}
                className="rounded-xl shadow-lg overflow-hidden border border-primary/20"
              >
                {/* CITY HEADER WITH COUNT */}
                <div className="bg-[#F4B400] px-6 py-3 flex items-center justify-between">
                  <h3 className="font-serif text-lg font-semibold text-black">
                    {city}
                  </h3>
                  <span className="text-sm font-medium text-black/80">
                    {members.length} Member{members.length > 1 ? "s" : ""}
                  </span>
                </div>

                {/* MEMBERS LIST */}
                <ul className="divide-y divide-primary/10 bg-background">
                  {members.map((name, index) => {
                    const isCoordinator = coordinatorSet.has(
                      `${name.toLowerCase()}|${city.toLowerCase()}`
                    );

                    return (
                        <li
                          className={`px-6 py-3 flex items-center justify-between transition-colors ${
                            isCoordinator
                              ? "bg-[#F4B400]/15 hover:bg-[#F4B400]/25"
                              : "hover:bg-primary/5"
                          }`}
                        >
                          <span
                            className={`font-medium ${
                              isCoordinator ? "text-black" : "text-foreground"
                            }`}
                          >
                            {name}
                          </span>


                          <span
                            className={`text-xs rounded-full px-3 py-1 font-semibold ${
                              isCoordinator
                                ? "bg-[#F4B400] text-black"
                                : "bg-primary/10 text-primary"
                            }`}
                          >
                            {isCoordinator ? "Executive Member" : "General Member"}
                          </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>


    </Layout>
  );
}
