import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import {
  Heart,
  BookOpen,
  Stethoscope,
  HandHeart,
  Scale,
  TargetIcon,
} from "lucide-react";
import logoImg from "@assets/SKSVS_logo_updated_1768226448715.png";
import { useLanguage } from "@/lib/language";
import { HistoryTimeline } from "@/components/sections/HistoryTimeline";
import { CoreValues } from "@/components/sections/CoreValues";
import { MissionVision } from "@/components/sections/MissionVision";
import { GeographicalPresence } from "@/components/sections/GeographicalPresence";


export default function About() {
  const { t } = useLanguage();

  const values = [
    {
      icon: Heart,
      title: t("Unity", "એકતા"),
      desc: t(
        "Strength through togetherness and mutual respect",
        "સાથે રહેવા અને પરસ્પર આદર દ્વારા શક્તિ",
      ),
    },
    {
      icon: BookOpen,
      title: t("Knowledge", "જ્ઞાન"),
      desc: t(
        "Empowering through knowledge and learning",
        "જ્ઞાન અને શિક્ષણ દ્વારા સશક્તિકરણ",
      ),
    },
    {
      icon: HandHeart,
      title: t("Social Service", "સમાજ સેવા"),
      desc: t(
        "Selfless dedication to community welfare",
        "સમુદાયના કલ્યાણ માટે નિઃસ્વાર્થ સમર્પણ",
      ),
    },
    {
      icon: Scale,
      title: t("Justice", "ન્યાય"),
      desc: t(
        "Fair and impartial resolution of disputes",
        "વિવાદોનું નિષ્પક્ષ અને તટસ્થ નિરાકરણ",
      ),
    },
  ];

  const contributions = [
    {
      icon: BookOpen,
      title: t("Education", "શિક્ષણ"),
      description: t(
        "Scholarship programs, educational guidance, and support for students pursuing higher education.",
        "શિષ્યવૃત્તિ કાર્યક્રમો, શૈક્ષણિક માર્ગદર્શન અને ઉચ્ચ શિક્ષણ મેળવતા વિદ્યાર્થીઓ માટે ટેકો.",
      ),
      color: "bg-chart-1",
    },
    {
      icon: Stethoscope,
      title: t("Healthcare", "આરોગ્ય સંભાળ"),
      description: t(
        "Connecting members with medical professionals, health camps, and emergency medical assistance.",
        "સભ્યોને તબીબી વ્યાવસાયિકો, આરોગ્ય શિબિરો અને કટોકટી તબીબી સહાય સાથે જોડવા.",
      ),
      color: "bg-chart-4",
    },
    {
      icon: HandHeart,
      title: t("Moral Support", "નૈતિક સમર્થન"),
      description: t(
        "Standing together during celebrations, challenges, and life transitions.",
        "ઉજવણીઓ, પડકારો અને જીવનના પરિવર્તનો દરમિયાન સાથે ઉભા રહેવું.",
      ),
      color: "bg-chart-2",
    },
    {
      icon: Scale,
      title: t("Rectification & Settlement", "સુધારણા અને સેટલમેન્ટ"),
      description: t(
        "Mediating disputes and fostering harmony within the community.",
        "વિવાદોમાં મધ્યસ્થી કરવી અને સમુદાયમાં સંવાદિતા વધારવી.",
      ),
      color: "bg-chart-5",
    },
  ];
  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-primary dark:bg-black z-0" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-accent/20 z-10" />
        <div className="absolute inset-0 pattern-bg opacity-10 z-20" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 z-30">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {t("About Samast Kathiyawad", "સમસ્ત કાઠિયાવાડ વિશે")}
              <br />
              <span className="text-accent drop-shadow-sm">
                {t("Sunni Vora Samaj", "સુન્ની વોરા સમાજ")}
              </span>
            </h1>
            <div className="h-1.5 w-24 bg-accent mb-6 rounded-full shadow-lg" />
            <p className="text-xl text-white/90 leading-relaxed max-w-2xl">
              {t(
                "A community bound by shared values, heritage, and a commitment to collective growth and prosperity.",
                "સહિયારા મૂલ્યો, વારસો અને સામૂહિક વિકાસ અને સમૃદ્ધિ માટેની પ્રતિબદ્ધતાથી બંધાયેલો સમુદાય.",
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-6">
                {t("Our History", "અમારો ઇતિહાસ")}
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  {t(
                    "The Samast Kathiyawad Sunni Vora Samaj (SKSVS) has its roots deeply embedded in the rich cultural heritage of the Kathiyawad region in Gujarat, India. Established over five years ago, our community organization was formed with the vision of uniting members across geographical boundaries.",
                    "સમસ્ત કાઠિયાવાડ સુન્ની વોરા સમાજ (SKSVS) ના મૂળ ગુજરાત, ભારતના કાઠિયાવાડ પ્રદેશના સમૃદ્ધ સાંસ્કૃતિક વારસામાં ઊંડે સુધી જડાયેલા છે. પાંચ વર્ષ પહેલાં સ્થપાયેલ, અમારું સામુદાયિક સંગઠન ભૌગોલિક સીમાઓ પર સભ્યોને એક કરવાના વિઝન સાથે રચવામાં આવ્યું હતું.",
                  )}
                </p>
                <p>
                  {t(
                    "What began as small gatherings of like-minded individuals has grown into a robust network spanning over 8 cities, connecting thousands of families and professionals who share common values and aspirations.",
                    "સમાન વિચારધારા ધરાવતા વ્યક્તિઓના નાના મેળાવડા તરીકે જે શરૂ થયું હતું તે 8 થી વધુ શહેરોમાં ફેલાયેલ એક મજબૂત નેટવર્કમાં વિકસ્યું છે, જે હજારો પરિવારો અને વ્યાવસાયિકોને જોડે છે જેઓ સમાન મૂલ્યો અને આકાંક્ષાઓ શેર કરે છે.",
                  )}
                </p>
                <p>
                  {t(
                    "Through several years of dedicated service, SKSVS has played a pivotal role in education, healthcare initiatives, and social welfare programs that have transformed countless lives within our Sunni Vora community.",
                    "સમર્પિત સેવાના અનેક વર્ષો દ્વારા, SKSVS એ શિક્ષણ, આરોગ્ય સંભાળ પહેલ અને સામાજિક કલ્યાણ કાર્યક્રમોમાં મુખ્ય ભૂમિકા ભજવી છે જેણે અમારા સુન્ની વોરા સમુદાયમાં અસંખ્ય જીવન બદલી નાખ્યા છે.",
                  )}
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5 flex items-center justify-center">
                <div className="text-center p-8">
                  <img
                    src={logoImg}
                    alt="SKSVS Logo"
                    className="w-32 h-32 object-contain mx-auto mb-4"
                  />
                  <h3 className="font-serif text-2xl font-bold text-foreground">
                    {t("Since 2020", "2020 થી")}
                  </h3>
                  <p className="text-muted-foreground">
                    {t("Serving Our Community", "અમારા સમુદાયની સેવા")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="py-16 lg:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {t("Core Values & Principles", "મુખ્ય મૂલ્યો અને સિદ્ધાંતો")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t(
                "The foundation upon which our community stands strong",
                "જે પાયા પર આપણો સમુદાય મજબૂત છે",
              )}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={value.title}
                className="border-0 shadow-md text-center"
                data-testid={`card-value-${index}`}
              >
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{value.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section> */}

      {/* NEW Core Values Section */}
      <CoreValues />

      {/* Timeline Section */}
      <HistoryTimeline />

      <section className="py-16 lg:py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {t("Community Contribution Areas", "સમુદાય યોગદાન ક્ષેત્રો")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t(
                "Our focus areas for community development and welfare",
                "સમુદાયના વિકાસ અને કલ્યાણ માટેના અમારા ફોકસ વિસ્તારો",
              )}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {contributions.map((item, index) => (
              <Card
                key={item.title}
                className="card-hover border-0 shadow-md overflow-hidden"
                data-testid={`card-contribution-${index}`}
              >
                <CardContent className="p-0 flex">
                  <div className={`${item.color} w-2 flex-shrink-0`} />
                  <div className="p-6 flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-6 w-6 text-foreground" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Geographical Presence Section */}
      <GeographicalPresence />

      {/* Mission & Vision Section */}
      <MissionVision />
      
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <TargetIcon className="h-12 w-12 mx-auto mb-6 text-accent" />
            <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-6">
              {t("Our Aim for the Future", "ભવિષ્ય માટે અમારું લક્ષ્ય")}
            </h2>
            <p className="text-lg opacity-90 leading-relaxed">
              {t(
                "We envision a community where every member has access to opportunities for growth, where knowledge is shared freely, and where mutual support creates a foundation for collective prosperity. Through digital transformation and continued dedication, we aim to connect generations and preserve our rich heritage while embracing progress.",
                "અમે એવા સમુદાયની કલ્પના કરીએ છીએ જ્યાં દરેક સભ્યને વિકાસની તકો મળે, જ્યાં જ્ઞાન મુક્તપણે વહેંચવામાં આવે અને જ્યાં પરસ્પર સહકાર સામૂહિક સમૃદ્ધિ માટે પાયો બનાવે. ડિજિટલ પરિવર્તન અને સતત સમર્પણ દ્વારા, અમારું લક્ષ્ય પ્રગતિને અપનાવતી વખતે પેઢીઓને જોડવાનું અને આપણા સમૃદ્ધ વારસાને સાચવવાનું છે.",
              )}
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
