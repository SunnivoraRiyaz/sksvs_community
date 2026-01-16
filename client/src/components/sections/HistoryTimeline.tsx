import { useLanguage } from "@/lib/language";

interface TimelineEvent {
  year: string;
  title: string;
  guTitle: string;
  description: string;
  guDescription: string;
  icon: string;
}

interface HistoryTimelineProps {
  className?: string;
}

export const HistoryTimeline = ({ className = "" }: HistoryTimelineProps) => {
  const { t } = useLanguage();

  const timelineEvents: TimelineEvent[] = [
    {
      year: "2021",
      title: "Foundation & Vision",
      guTitle: "પાયાનું સ્થાપન અને દ્રષ્ટિ",
      description:
        "SKSVS was established in the aftermath of independence, bringing together Kathiyawadi families to preserve cultural identity and support community welfare.",
      guDescription:
        "સ્વતંત્રતા બાદ SKSVS ની સ્થાપના કરવામાં આવી, જેમાં કાઠિયાવાડી પરિવારોને એકત્ર કરી સાંસ્કૃતિક ઓળખ જાળવવા અને સમુદાયના કલ્યાણ માટે એક મજબૂત પાયાનું નિર્માણ થયું.",
      icon: "SparklesIcon",
    },
    {
      year: "2022",
      title: "Educational & Health Initiatives",
      guTitle: "શિક્ષણ અને આરોગ્ય પહેલ",
      description:
        "Launched scholarship programs and educational support systems for higher education and professional growth.",
      guDescription:
        "ઉચ્ચ શિક્ષણ અને વ્યાવસાયિક વિકાસ માટે શિષ્યવૃત્તિ યોજનાઓ અને શૈક્ષણિક સહાય પ્રણાલીઓ શરૂ કરવામાં આવી.",
      icon: "AcademicCapIcon",
    },
    {
      year: "2023",
      title: "Pan-Kathiyawad Expansion",
      guTitle: "કાઠિયાવાડ વ્યાપી વિસ્તરણ",
      description:
        "Established regional chapters across multiple states, strengthening community bonds nationwide.",
      guDescription:
        "વિવિધ રાજ્યોમાં પ્રાદેશિક શાખાઓની સ્થાપના કરી રાષ્ટ્રવ્યાપી સમુદાયિક બંધનને વધુ મજબૂત બનાવવામાં આવ્યું.",
      icon: "GlobeAltIcon",
    },
    {
      year: "2024",
      title: "Cultural Renaissance",
      guTitle: "સાંસ્કૃતિક પુનર્જાગરણ",
      description:
        "Initiated cultural festivals and heritage preservation programs for future generations.",
      guDescription:
        "આવતી પેઢીઓ માટે સાંસ્કૃતિક ઉત્સવો અને વારસા સંરક્ષણ કાર્યક્રમોની શરૂઆત કરવામાં આવી.",
      icon: "MusicalNoteIcon",
    },
    {
      year: "2025",
      title: "Professional Network Launch",
      guTitle: "વ્યાવસાયિક નેટવર્કનો પ્રારંભ",
      description:
        "Launched the Expert Directory to support professional collaboration and growth.",
      guDescription:
        "વ્યાવસાયિક સહયોગ અને વિકાસને પ્રોત્સાહન આપવા માટે નિષ્ણાત ડિરેક્ટરી શરૂ કરવામાં આવી.",
      icon: "BriefcaseIcon",
    },
    {
      year: "2026",
      title: "Digital Transformation",
      guTitle: "ડિજિટલ પરિવર્તન",
      description:
        "Introduced digital directories, communication platforms, and online community engagement.",
      guDescription:
        "ડિજિટલ ડિરેક્ટરી, સંચાર પ્લેટફોર્મ અને ઑનલાઇન સમુદાયિક જોડાણની શરૂઆત કરવામાં આવી.",
      icon: "ComputerDesktopIcon",
    },
  ];

  return (
    <section
      className={`bg-gradient-to-b bg-muted/60 from-primary/5 to-background py-16 lg:py-24 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-accent/20 rounded-full mb-4 border border-accent/30">
            <p className="text-sm font-semibold text-accent">
              {t("Our Journey", "અમારો સફર")}
            </p>
          </div>

          <h2 className="text-3xl lg:text-4xl font-serif font-bold mb-4">
            {t(
              "5+ Years of Community Excellence",
              "૫+ વર્ષોની સામાજિક શ્રેષ્ઠતા"
            )}
          </h2>

          <p className="text-muted-foreground max-w-3xl mx-auto">
            {t(
              "A timeline of resilience, unity, and service to the Kathiyawad Sunni Vora community.",
              "કાઠિયાવાડ સુન્ની વોરા સમાજ માટેની સેવા, એકતા અને પરિવર્તનના સફરની સમયરેખા"
            )}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-accent/30 lg:-ml-px" />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <div
                key={event.year}
                className={`relative flex flex-col lg:flex-row gap-8 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                <div className="lg:w-1/2">
                  <div className="bg-background rounded-xl p-6 shadow-md border border-accent/20">
                    <p className="text-2xl font-serif font-bold text-accent mb-2">
                      {event.year}
                    </p>

                    <h3 className="text-xl font-serif font-semibold mb-2">
                      {t(event.title, event.guTitle)}
                    </h3>

                    <p className="text-muted-foreground">
                      {t(event.description, event.guDescription)}
                    </p>
                  </div>
                </div>

                <div className="absolute left-6 lg:left-1/2 top-6 w-4 h-4 bg-accent rounded-full border-4 border-background lg:-ml-2" />
                <div className="lg:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
