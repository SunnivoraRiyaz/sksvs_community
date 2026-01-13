import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, MapPin, Briefcase, Award, ArrowRight, Megaphone, FileText, Phone } from "lucide-react";
import logoImg from "@assets/SKSVS_logo_updated_1768226448715.png";
import { useLanguage } from "@/lib/language";

const stats = [
  { icon: Users, value: "800+", label: "Professionals" },
  { icon: MapPin, value: "8+", label: "Cities Covered" },
  { icon: Briefcase, value: "12+", label: "Expertise Categories" },
  { icon: Award, value: "5+", label: "Years of Service" },
];

const quickLinks = [
  {
    icon: Users,
    title: "Community Experts Directory/Profiles",
    guTitle: "સમુદાય નિષ્ણાતોની ડિરેક્ટરી/પ્રોફાઇલ્સ",
    description: "Find professionals and experts from our community",
    guDescription: "અમારા સમુદાયના વ્યાવસાયિકો અને નિષ્ણાતો શોધો",
    href: "/experts",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Megaphone,
    title: "Announcements",
    guTitle: "જાહેરાતો",
    description: "Stay updated with community news and circulars",
    guDescription: "સમુદાયના સમાચાર અને પરિપત્રો સાથે અપડેટ રહો",
    href: "/announcements",
    color: "bg-accent/20 text-accent-foreground",
  },
  {
    icon: FileText,
    title: "Meeting Reports",
    guTitle: "મીટિંગ રિપોર્ટ્સ",
    description: "Access documented meeting summaries and decisions",
    guDescription: "દસ્તાવેજીકૃત મીટિંગ સારાંશ અને નિર્ણયો ઍક્સેસ કરો",
    href: "/meetings",
    color: "bg-secondary text-secondary-foreground",
  },
  {
    icon: Phone,
    title: "Contact/Inquiry",
    guTitle: "સંપર્ક/પૂછપરછ",
    description: "Get in touch with community developers",
    guDescription: "સમુદાયના ડેવલપર્સ સાથે સંપર્ક કરો",
    href: "/contact",
    color: "bg-chart-3/10 text-chart-3",
  },
];

export default function Home() {
  const { t } = useLanguage();
  return (
    <Layout>
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        {/* Background Layers */}
        <div className="absolute inset-0 bg-primary/95 dark:bg-black z-0" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-accent/20 z-10" />
        <div className="absolute inset-0 pattern-bg opacity-10 z-20" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 z-30">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left animate-in fade-in slide-in-from-left duration-1000">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent border border-accent/30 mb-6 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                <span className="text-xs font-bold uppercase tracking-wider">
                  {t("Est. 2020", "સ્થાપના 2020")}
                </span>
              </div>
              
              <h1 className="font-serif text-5xl lg:text-7xl font-bold text-white mb-6 leading-[1.1]">
                {t("Samast Kathiyawad", "સમસ્ત કાઠિયાવાડ")} <br />
                <span className="text-accent drop-shadow-sm">{t("Sunni Vora Samaj", "સુન્ની વોરા સમાજ")}</span>
              </h1>
              
              <p className="text-xl text-white/80 mb-10 max-w-xl leading-relaxed">
                {t("Connecting our heritage with the future. A platform for unity, empowerment, and community growth across Gujarat.", "આપણા વારસાને ભવિષ્ય સાથે જોડે છે. ગુજરાતમાં એકતા, સશક્તિકરણ અને સામુદાયિક વિકાસ માટેનું પ્લેટફોર્મ.")}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/experts">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-8 shadow-xl shadow-accent/20" data-testid="button-explore-directory">
                    {t("Explore Directory", "ડિરેક્ટરી શોધો")}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm px-8" data-testid="button-learn-more">
                    {t("Our Mission", "અમારું મિશન")}
                  </Button>
                </Link>
              </div>
            </div>

            <div className="hidden lg:block relative animate-in fade-in zoom-in duration-1000">
              <div className="relative z-10 bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 shadow-2xl">
                <img src={logoImg} alt="SKSVS Logo" className="w-full h-auto max-w-[300px] mx-auto drop-shadow-2xl filter brightness-110" />
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-primary/30 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-vibrant relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center group" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 mb-4 group-hover:bg-accent/20 transition-colors shadow-inner">
                  <stat.icon className="h-7 w-7 text-accent" />
                </div>
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2 tracking-tight">{stat.value}</div>
                <div className="text-sm font-semibold uppercase tracking-widest text-accent/80">{t(stat.label, stat.label)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-muted/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t("Our Vision & Objectives", "અમારા વિઝન અને ઉદ્દેશ્યો")}
            </h2>
            <div className="h-1.5 w-24 bg-accent mx-auto mb-6 rounded-full shadow-sm shadow-accent/20" />
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              {t("Building a stronger community through unity, education, and mutual support.", "એકતા, શિક્ષણ અને પરસ્પર સહકાર દ્વારા મજબૂત સમુદાયનું નિર્માણ.")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: t("Education", "શિક્ષણ"), desc: t("Supporting academic excellence and scholarship programs", "શૈક્ષણિક શ્રેષ્ઠતા અને શિષ્યવૃત્તિ કાર્યક્રમોને ટેકો") },
              { title: t("Healthcare", "આરોગ્ય સંભાળ"), desc: t("Facilitating access to medical professionals and resources", "તબીબી વ્યાવસાયિકો અને સંસાધનોની પહોંચને સરળ બનાવવી") },
              { title: t("Moral Support", "નૈતિક સમર્થન"), desc: t("Standing together in times of need and celebration", "જરૂરિયાત અને ઉજવણીના સમયે સાથે ઉભા રહેવું") },
              { title: t("Settlement", "સેટલમેન્ટ"), desc: t("Assisting in dispute resolution and community harmony", "વિવાદ નિવારણ અને સામુદાયિક સંવાદિતામાં મદદ કરવી") },
            ].map((item, index) => (
              <Card key={item.title} className="card-hover border-0 shadow-xl bg-background group overflow-hidden" data-testid={`card-vision-${index}`}>
                <div className="absolute top-0 left-0 w-full h-1 bg-primary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                <CardContent className="p-8 text-center relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/10 transition-colors">
                    <span className="font-serif font-bold text-2xl text-primary">{index + 1}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t("Quick Access", "ઝડપી ઍક્સેસ")}
            </h2>
            <div className="h-1.5 w-24 bg-accent mx-auto mb-6 rounded-full" />
            <p className="text-muted-foreground text-lg">
              {t("Navigate to the resources you need", "તમને જોઈતા સંસાધનો પર જાઓ")}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Card className="card-hover h-full cursor-pointer border-0 shadow-xl bg-background group" data-testid={`card-quick-${link.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  <CardContent className="p-8">
                    <div className={`w-14 h-14 rounded-2xl ${link.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <link.icon className="h-7 w-7" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{t(link.title, link.guTitle)}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{t(link.description, link.guDescription)}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-primary uppercase tracking-wider">
                      {t("Explore", "તપાસો")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
