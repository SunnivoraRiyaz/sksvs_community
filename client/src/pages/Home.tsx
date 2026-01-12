import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, MapPin, Briefcase, Award, ArrowRight, Megaphone, FileText, Phone } from "lucide-react";

const stats = [
  { icon: Users, value: "2,500+", label: "Professionals" },
  { icon: MapPin, value: "45+", label: "Cities Covered" },
  { icon: Briefcase, value: "12", label: "Expertise Categories" },
  { icon: Award, value: "50+", label: "Years of Service" },
];

const quickLinks = [
  {
    icon: Users,
    title: "Community Experts Directory",
    description: "Find professionals and experts from our community",
    href: "/experts",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Megaphone,
    title: "Announcements",
    description: "Stay updated with community news and circulars",
    href: "/announcements",
    color: "bg-accent/20 text-accent-foreground",
  },
  {
    icon: FileText,
    title: "Meeting Reports",
    description: "Access documented meeting summaries and decisions",
    href: "/meetings",
    color: "bg-secondary text-secondary-foreground",
  },
  {
    icon: Phone,
    title: "Contact Us",
    description: "Get in touch with community leadership",
    href: "/contact",
    color: "bg-chart-3/10 text-chart-3",
  },
];

export default function Home() {
  return (
    <Layout>
      <section className="relative overflow-hidden pattern-bg">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Welcome to Our Community
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Samast Kathiyawad<br />
              <span className="text-gradient">Sunnivora Samaj</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              A united community dedicated to education, healthcare, moral support, and the welfare of our members across Kathiyawad and beyond.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/experts">
                <Button size="lg" className="gap-2" data-testid="button-explore-directory">
                  Explore Directory
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" data-testid="button-learn-more">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 mb-3">
                  <stat.icon className="h-6 w-6 text-accent" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Our Vision & Objectives
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Building a stronger community through unity, education, and mutual support.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Education", desc: "Supporting academic excellence and scholarship programs" },
              { title: "Healthcare", desc: "Facilitating access to medical professionals and resources" },
              { title: "Moral Support", desc: "Standing together in times of need and celebration" },
              { title: "Settlement", desc: "Assisting in dispute resolution and community harmony" },
            ].map((item, index) => (
              <Card key={item.title} className="card-hover border-0 shadow-md" data-testid={`card-vision-${index}`}>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                    <span className="font-serif font-bold text-lg text-accent-foreground">{index + 1}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Quick Access
            </h2>
            <p className="text-muted-foreground">
              Navigate to the resources you need
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Card className="card-hover h-full cursor-pointer border-0 shadow-md" data-testid={`card-quick-${link.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-xl ${link.color} flex items-center justify-center mb-4`}>
                      <link.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold mb-2">{link.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{link.description}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                      Explore <ArrowRight className="h-4 w-4" />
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
