import {
  Heart,
  ShieldCheck,
  GraduationCap,
  Globe,
  Hand,
  Lightbulb,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

interface Value {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

interface CoreValuesProps {
  className?: string;
}

export const CoreValues = ({ className = '' }: CoreValuesProps) => {
  const values: Value[] = [
    {
      icon: Heart,
      title: 'Unity & Brotherhood',
      description:
        'We believe in the strength of collective action and mutual support. Every member is valued, and together we create a network of trust and solidarity that transcends geographical boundaries.',
      color: 'bg-primary',
    },
    {
      icon: ShieldCheck,
      title: 'Integrity & Transparency',
      description:
        'Honesty and ethical conduct form the foundation of our community. We maintain open communication, transparent governance, and accountability in all our initiatives.',
      color: 'bg-indigo-400',
    },
    {
      icon: GraduationCap,
      title: 'Education & Excellence',
      description:
        'We champion continuous learning and professional development, empowering members to achieve their highest potential.',
      color: 'bg-accent',
    },
    {
      icon: Globe,
      title: 'Cultural Preservation',
      description:
        'We actively preserve Kathiyawadi traditions and heritage while adapting to modern times.',
      color: 'bg-slate-600',
    },
    {
      icon: Hand,
      title: 'Service & Welfare',
      description:
        'Community welfare drives our actions—from supporting members in need to broader social causes.',
      color: 'bg-amber-600',
    },
    {
      icon: Lightbulb,
      title: 'Innovation & Progress',
      description:
        'We embrace innovation and technology to keep our community forward-looking and relevant.',
      color: 'bg-emerald-600',
    },
  ];

  return (
    <section className={`bg-muted py-16 lg:py-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-accent/20 rounded-full mb-4 border border-accent/30">
            <p className="text-sm font-semibold text-accent">
              Our Foundation
            </p>
          </div>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold mb-4">
            Core Values That Guide Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            These principles shape our culture, influence our decisions, and
            define how we grow together as a community.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-8 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
            >
              <div
                className={`w-16 h-16 ${value.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <value.icon size={32} className="text-white" />

              </div>

              <h3 className="text-xl font-serif font-semibold mb-3">
                {value.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
