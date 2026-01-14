import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, MapPin, Briefcase, Award, ArrowRight, Megaphone, FileText, Phone, Heart, Globe, Lightbulb } from "lucide-react";
import logoImg from "@assets/SKSVS_logo_updated_1768226448715.png";
import heroImg from "@assets/stock_images/community_unity_hand_4066ea38.jpg";
import { useLanguage } from "@/lib/language";

const stats = [
  { icon: Users, value: "800+", label: "Professionals" },
  { icon: MapPin, value: "8+", label: "Cities Covered" },
  { icon: Briefcase, value: "12+", label: "Expertise Categories" },
  { icon: Award, value: "5+", label: "Years of Service" },
];

const activityGrid = [
  {
    title: "Community Gatherings",
    guTitle: "સમુદાય મેળાવડા",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800",
    size: "col-span-2 row-span-2",
  },
  {
    title: "Education Support",
    guTitle: "શિક્ષણ સહાય",
    image: "https://images.unsplash.com/photo-1523050335392-9beffa5d2205?auto=format&fit=crop&q=80&w=800",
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
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800",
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

export default function Home() {
  const { t } = useLanguage();
  return (
    <Layout>
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Hero Image Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="Community Unity" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent dark:from-black dark:via-black/80" />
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
            
            <h1 className="font-serif text-6xl lg:text-8xl font-bold text-white mb-8 leading-[1.05]">
              {t("A Legacy of", "વારસો")}<br />
              <span className="text-accent drop-shadow-lg italic">{t("Unity & Progress", "એકતા અને પ્રગતિ")}</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-white/90 mb-12 max-w-2xl leading-relaxed font-light">
              {t("Empowering the Sunni Vora community through collective wisdom, professional networking, and shared cultural values.", "સામૂહિક ડહાપણ, વ્યાવસાયિક નેટવર્કિંગ અને સહિયારા સાંસ્કૃતિક મૂલ્યો દ્વારા સુન્ની વોરા સમુદાયને સશક્ત બનાવવો.")}
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <Link href="/experts">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-10 h-16 text-lg rounded-2xl shadow-2xl shadow-accent/40 group transition-all" data-testid="button-explore-directory">
                  {t("Find Experts", "નિષ્ણાતો શોધો")}
                  <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 backdrop-blur-md px-10 h-16 text-lg rounded-2xl" data-testid="button-learn-more">
                  {t("Our Journey", "અમારી સફર")}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Logo Decoration */}
        <div className="hidden lg:block absolute right-20 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] -z-0" />
        <div className="hidden lg:block absolute right-32 top-1/2 -translate-y-1/2 animate-in fade-in zoom-in duration-1500 delay-300">
          <div className="relative p-12 bg-white/5 backdrop-blur-xl rounded-[40px] border border-white/10 shadow-[0_0_100px_rgba(212,160,23,0.1)]">
            <img src={logoImg} alt="SKSVS Logo" className="w-64 h-64 object-contain filter drop-shadow-[0_0_30px_rgba(212,160,23,0.5)]" />
          </div>
        </div>
      </section>

      {/* Modern Stats Overlay */}
      <section className="relative z-20 -mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-background/80 backdrop-blur-2xl rounded-[32px] p-10 lg:p-16 border border-border/50 shadow-2xl">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/5 mb-6">
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-5xl font-bold text-foreground mb-2 tracking-tighter">{stat.value}</div>
                  <div className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">{t(stat.label, stat.label)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Community in Action Grid */}
      <section className="py-32 lg:py-48 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="font-serif text-5xl lg:text-7xl font-bold text-foreground mb-8 leading-tight">
                {t("Community in", "સમુદાય")}<br />
                <span className="text-primary italic">{t("Vibrant Action", "ક્રિયાશીલ")}</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {t("Exploring our initiatives and collective efforts that shape a brighter future for every member.", "અમારી પહેલ અને સામૂહિક પ્રયાસોની શોધ જે દરેક સભ્ય માટે ઉજ્જવળ ભવિષ્ય ઘડે છે.")}
              </p>
            </div>
            <Link href="/announcements">
              <Button variant="ghost" className="text-lg font-bold hover:bg-primary/5 gap-2 group">
                {t("View All Activities", "બધી પ્રવૃત્તિઓ જુઓ")}
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[800px]">
            {activityGrid.map((item, idx) => (
              <div 
                key={idx} 
                className={`relative group overflow-hidden rounded-[32px] ${item.size} cursor-pointer`}
                data-testid={`activity-grid-${idx}`}
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                  <h3 className="text-3xl font-serif font-bold text-white mb-2">{t(item.title, item.guTitle)}</h3>
                  <div className="h-1 w-12 bg-accent rounded-full mb-4" />
                  <p className="text-white/80 font-medium translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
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
              {t("Our Pillars of Success", "સફળતાના અમારા સ્તંભો")}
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
