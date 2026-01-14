import {
  Rocket,
  CheckCircle,
  Eye,
  Star,
} from "lucide-react";

interface MissionVisionProps {
  className?: string;
}

export const MissionVision = ({ className = '' }: MissionVisionProps) => {
  return (
    <section className={`bg-gradient-to-b from-background to-primary-dark py-16 lg:py-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-gradient-navy-gold rounded-2xl p-8 lg:p-12 text-foreground shadow-golden border border-accent/30">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent-dark rounded-xl flex items-center justify-center flex-shrink-0 shadow-golden">
                <Rocket className="h-8 w-8 text-primary-dark" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-headline font-bold">Our Mission</h2>
            </div>

            <div className="space-y-4">
              <p className="text-lg font-body leading-relaxed opacity-95">
                To create a thriving, interconnected community that preserves Kathiyawadi cultural heritage while empowering members through education, professional networking, and collective welfare initiatives.
              </p>

              <div className="space-y-3 pt-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <p className="font-body">Foster unity and brotherhood among all community members across India</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <p className="font-body">Provide platforms for professional growth and business collaboration</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <p className="font-body">Support educational advancement through scholarships and mentorship</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <p className="font-body">Preserve and promote Kathiyawadi traditions, language, and cultural practices</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 lg:p-12 text-foreground shadow-navy border border-accent/30">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent-dark rounded-xl flex items-center justify-center flex-shrink-0 shadow-golden">
                <Eye className="h-8 w-8 text-primary-dark" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-headline font-bold">Our Vision</h2>
            </div>

            <div className="space-y-4">
              <p className="text-lg font-body leading-relaxed opacity-95">
                To be the most progressive and inclusive Kathiyawadi community organization, recognized for excellence in cultural preservation, member empowerment, and social impact across generations.
              </p>

              <div className="space-y-3 pt-4">
                <div className="flex items-start gap-3">
                  <Star className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <p className="font-body">Become the definitive digital hub for all SKSVS community needs and services</p>
                </div>
                <div className="flex items-start gap-3">
                  <Star className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <p className="font-body">Establish 25+ regional chapters with active participation in every major Indian city</p>
                </div>
                <div className="flex items-start gap-3">
                  <Star className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <p className="font-body">Create sustainable welfare programs benefiting 10,000+ community members annually</p>
                </div>
                <div className="flex items-start gap-3">
                  <Star className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <p className="font-body">Build a legacy of cultural pride and professional excellence for future generations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};