import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, MapPin, Briefcase, Award, ArrowRight, Megaphone, FileText, Phone, Heart, Globe, Lightbulb } from "lucide-react";
import communityGatheringsImg from "@assets/community_togather_1768409321418.png";
import youthEmpowermentImg from "@assets/youth_1768409329123.png";
import logoImg from "@assets/SKSVS_logo_updated_1768226448715.png";
import heroImg from "@assets/community_1768404982222.jpg";
import { useLanguage } from "@/lib/language";
import { SidebarGroupLabel } from "@/components/ui/sidebar";

const stats = [
  { icon: Users, value: "800+", label: "Professionals", guLabel: "વ્યાવસાયિકો"},
  { icon: MapPin, value: "8+", label: "Cities Covered", guLabel: "શહેરો"},
  { icon: Briefcase, value: "12+", label: "Expertise Categories", guLabel: "નિષ્ણાત ક્ષેત્રો"},
  { icon: Award, value: "5+", label: "Years of Service", guLabel: "સેવા ના વર્ષોા"},
];

const activityGrid = [
  {
    title: "Community Gatherings",
    guTitle: "સમાજ ની મિટિંગો",
    image: communityGatheringsImg,
    size: "col-span-2 row-span-2",
  },
  {
    title: "Education Support",
    guTitle: "શિક્ષણ સહાય",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800",
    size: "col-span-1 row-span-1",
  },
  {
    title: "Healthcare Initiatives",
    guTitle: "આરોગ્ય સંભાળ પહેલ",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800",
    size: "col-span-1 row-span-1",
  },
  {
    title: "Youth Empowerment",
    guTitle: "યુવા સશક્તિકરણ",
    image: youthEmpowermentImg,
    size: "col-span-2 row-span-1",
  },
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

const expertiseVarieties = [
  { icon: Globe, label: "Doctors", guLabel: "ડોકટરો" },
  { icon: Briefcase, label: "Engineers", guLabel: "એન્જિનિયરો" },
  { icon: FileText, label: "CAs", guLabel: "સીએ" },
  { icon: Lightbulb, label: "Scholars", guLabel: "વિદ્વાનો" },
  { icon: Users, label: "IT Professionals", guLabel: "આઈટી પ્રોફેશનલ્સ" },
  { icon: Award, label: "Businessmen", guLabel: "વેપારીઓ" },
  { icon: Heart, label: "Social Workers", guLabel: "સામાજિક કાર્યકરો" },
  { icon: MapPin, label: "Lawyers", guLabel: "વકીલો" }
];

const citiesCovered = [
  { name: "Veraval", guName: "વેરાવળ" },
  { name: "Mangrol", guName: "માંગરોળ" },
  { name: "Junagadh", guName: "જૂનાગઢ" },
  { name: "Jetpur", guName: "જેતપુર" },
  { name: "Prabhas Patan", guName: "પ્રભાસ પાટણ" },
  { name: "Una", guName: "ઉના" },
  { name: "Delwada", guName: "દેલવાડા" },
  { name: "Aurangabad", guName: "ઔરંગાબાદ" }
];

export default function Home() {
  const { t } = useLanguage();
  return (
    <Layout>
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Hero Image Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="Community Unity" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent dark:from-black dark:via-black/80" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 z-10">
          <div className="max-w-3xl animate-in fade-in slide-in-from-left duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 text-accent border border-accent/30 mb-8 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
              </span>
              <span className="text-sm font-bold uppercase tracking-wider">
                {t("Official Portal of SKSVS", "SKSVS નું સત્તાવાર પોર્ટલ")}
              </span>
            </div>
            
            <h1 className="font-serif text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {t("Samast Kathiyawad", "સમસ્ત કાઠિયાવાડ")} <br />
              <span className="text-accent drop-shadow-sm">{t("Sunni Vora Samaj", "સુન્ની વોરા સમાજ")}</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-white/80 mb-10 max-w-2xl leading-relaxed font-medium">
              {t("A Legacy of Unity & Progress", "એકતા અને પ્રગતિનો વારસો")}
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <Link href="/experts">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-10 h-16 text-lg rounded-2xl shadow-2xl shadow-accent/40 group transition-all" data-testid="button-explore-directory">
                  {t("Find Experts", "નિષ્ણાતો શોધો")}
                  <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/10 text-white font-bold px-10 h-16 text-lg rounded-2xl backdrop-blur-md transition-all" data-testid="button-learn-more">
                  {t("Our Mission", "અમારું મિશન")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-20 -mt-16 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white dark:bg-black/40 backdrop-blur-2xl rounded-[40px] shadow-2xl border border-white/20 dark:border-white/10 overflow-hidden">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-primary/5 dark:divide-white/5">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="p-10 text-center hover:bg-primary/5 dark:hover:bg-white/5 transition-colors group"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/5 mb-6">
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>

                  <div className="text-5xl font-bold text-foreground mb-2 tracking-tighter">
                    {stat.value}
                  </div>

                  <div className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    {t(stat.label, stat.guLabel)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    <section className="py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              {t("Community in", "સમુદાય")}<br />
              <span className="text-primary italic">{t("Vibrant Action", "ક્રિયાશીલ")}</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("Exploring our initiatives and collective efforts that shape a brighter future for every member.", "અમારી પહેલ અને સામૂહિક પ્રયાસોની શોધ જે દરેક સભ્ય માટે ઉજ્જવળ ભવિષ્ય ઘડે છે.")}
            </p>
          </div>
          <Link href="/announcements">
            <Button variant="ghost" className="text-base font-bold hover:bg-primary/5 gap-2 group">
              {t("View All Activities", "બધી પ્રવૃત્તિઓ જુઓ")}
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 min-h-[600px]">
          {activityGrid.map((item, idx) => (
            <div 
              key={idx} 
              className={`relative group overflow-hidden rounded-[24px] ${item.size} cursor-pointer shadow-lg`}
              data-testid={`activity-grid-${idx}`}
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full min-h-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={ { minHeight: '100%' } }
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 flex flex-col justify-end p-8">
                <h3 className="text-2xl font-serif font-bold text-white mb-2">{t(item.title, item.guTitle)}</h3>
                <div className="h-1 w-10 bg-accent rounded-full mb-3" />
                <p className="text-white/80 text-sm font-medium translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  {t("Explore our commitment to", "અમારી પ્રતિબદ્ધતા") + " " + t(item.title, item.guTitle)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

      <section className="py-32 lg:py-48 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 pattern-bg opacity-5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <h2 className="font-serif text-5xl lg:text-6xl font-bold text-white mb-8">
              {t("Our Pillars of Success", " અમારા સફળતાના સ્તંભો")}
            </h2>
            <div className="h-1.5 w-32 bg-accent mx-auto mb-10 rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { icon: Heart, title: t("Education", "શિક્ષણ"), desc: t("Academic excellence programs", "શૈક્ષણિક શ્રેષ્ઠતા કાર્યક્રમો") },
              { icon: Globe, title: t("Healthcare", "આરોગ્ય સંભાળ"), desc: t("Comprehensive medical support", "વ્યાપક તબીબી સહાય") },
              { icon: Users, title: t("Moral Support", "નૈતિક સમર્થન"), desc: t("Unity in every step", "દરેક પગલામાં એકતા") },
              { icon: Lightbulb, title: t("Innovation", "નવીનતા"), desc: t("Digital community future", "ડિજિટલ સમુદાય ભવિષ્ય") },
            ].map((item, index) => (
              <Card key={item.title} className="bg-white/5 border-white/10 backdrop-blur-xl group hover:bg-white/10 transition-all duration-500 rounded-[32px] overflow-hidden" data-testid={`card-vision-${index}`}>
                <CardContent className="p-12 text-center">
                  <div className="w-20 h-20 rounded-3xl bg-accent/20 flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
                    <item.icon className="h-10 w-10 text-accent" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-white/60 text-lg leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          

          {/* New Sections: Expertise & Cities */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
            {/* Expertise Varieties */}
            <div className="bg-white/40 dark:bg-white/5 backdrop-blur-md rounded-[40px] p-10 shadow-xl border border-white/20 dark:border-white/10">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-primary/10 rounded-2xl">
                  <Briefcase className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground dark:text-white">{t("SKSVS Expertise", "SKSVS નિષ્ણાતો")}</h3>
                  <p className="text-sm text-muted-foreground dark:text-white/60">{t("Diverse professional landscape", "વિવિધ વ્યાવસાયિક ક્ષેત્રો")}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {expertiseVarieties.map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white dark:bg-white/10 hover:bg-primary/5 dark:hover:bg-primary/20 hover:scale-105 transition-all duration-300 border border-transparent hover:border-primary/10 shadow-sm group">
                    <item.icon className="h-6 w-6 text-primary/60 dark:text-primary/80 group-hover:text-primary transition-colors" />
                    <span className="text-xs font-bold text-center text-foreground/80 dark:text-white group-hover:text-primary">{t(item.label, item.guLabel)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cities Covered */}
            <div className="bg-white/40 dark:bg-white/5 backdrop-blur-md rounded-[40px] p-10 shadow-xl border border-white/20 dark:border-white/10">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-accent/20 rounded-2xl">
                  <MapPin className="h-8 w-8 text-accent-foreground dark:text-accent" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground dark:text-white">{t("Cities Covered by SKSVS", "આવરી લેવામાં આવેલા શહેરો")}</h3>
                  <p className="text-sm text-muted-foreground dark:text-white/60">{t("Our growing community network", "અમારું વિકસતું નેટવર્ક")}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {citiesCovered.map((city, idx) => (
                  <div key={idx} className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white dark:bg-white/10 hover:bg-accent/10 dark:hover:bg-accent/20 hover:scale-105 transition-all duration-300 border border-transparent hover:border-accent/20 shadow-sm group aspect-square">
                    <span className="text-sm font-bold text-center text-foreground dark:text-white group-hover:text-accent-foreground dark:group-hover:text-accent">{t(city.name, city.guName)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t("Quick Access", "ઝડપી ઍક્સેસ")}
            </h2>
            <div className="h-1.5 w-24 bg-accent mx-auto mb-6 rounded-full" />
            <p className="text-muted-foreground text-lg mb-16">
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
