import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, BookOpen, Stethoscope, HandHeart, Scale, Eye } from "lucide-react";

const values = [
  { icon: Heart, title: "Unity", desc: "Strength through togetherness and mutual respect" },
  { icon: BookOpen, title: "Education", desc: "Empowering through knowledge and learning" },
  { icon: HandHeart, title: "Service", desc: "Selfless dedication to community welfare" },
  { icon: Scale, title: "Justice", desc: "Fair and impartial resolution of disputes" },
];

const contributions = [
  {
    icon: BookOpen,
    title: "Education",
    description: "Scholarship programs, educational guidance, and support for students pursuing higher education.",
    color: "bg-chart-1",
  },
  {
    icon: Stethoscope,
    title: "Healthcare",
    description: "Connecting members with medical professionals, health camps, and emergency medical assistance.",
    color: "bg-chart-4",
  },
  {
    icon: HandHeart,
    title: "Moral Support",
    description: "Standing together during celebrations, challenges, and life transitions.",
    color: "bg-chart-2",
  },
  {
    icon: Scale,
    title: "Rectification & Settlement",
    description: "Mediating disputes and fostering harmony within the community.",
    color: "bg-chart-5",
  },
];

export default function About() {
  return (
    <Layout>
      <section className="relative pattern-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-6">
              About Samast Kathiyawad<br />Sunnivora Samaj
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A community bound by shared values, heritage, and a commitment to collective growth and prosperity.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Our History
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  The Samast Kathiyawad Sunnivora Samaj (SKSVS) has its roots deeply embedded in the rich cultural heritage of the Kathiyawad region in Gujarat, India. Established over five decades ago, our community organization was formed with the vision of uniting members across geographical boundaries.
                </p>
                <p>
                  What began as small gatherings of like-minded individuals has grown into a robust network spanning over 45 cities, connecting thousands of families and professionals who share common values and aspirations.
                </p>
                <p>
                  Through decades of dedicated service, SKSVS has played a pivotal role in education, healthcare initiatives, and social welfare programs that have transformed countless lives within our community.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-serif font-bold text-4xl">S</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground">Since 1975</h3>
                  <p className="text-muted-foreground">Serving Our Community</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Core Values & Principles
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The foundation upon which our community stands strong
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={value.title} className="border-0 shadow-md text-center" data-testid={`card-value-${index}`}>
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Community Contribution Areas
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our focus areas for community development and welfare
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {contributions.map((item, index) => (
              <Card key={item.title} className="card-hover border-0 shadow-md overflow-hidden" data-testid={`card-contribution-${index}`}>
                <CardContent className="p-0 flex">
                  <div className={`${item.color} w-2 flex-shrink-0`} />
                  <div className="p-6 flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-6 w-6 text-foreground" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <Eye className="h-12 w-12 mx-auto mb-6 text-accent" />
            <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-6">
              Our Vision for the Future
            </h2>
            <p className="text-lg opacity-90 leading-relaxed">
              We envision a community where every member has access to opportunities for growth, where knowledge is shared freely, and where mutual support creates a foundation for collective prosperity. Through digital transformation and continued dedication, we aim to connect generations and preserve our rich heritage while embracing progress.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
