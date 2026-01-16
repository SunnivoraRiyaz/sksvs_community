import {
  Heart,
  ShieldCheck,
  GraduationCap,
  HandHeart,
  Scale,
  Lightbulb,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/lib/language";

interface Value {
  icon: LucideIcon;
  title: string;
  guTitle: string;
  description: string;
  guDescription: string;
  color: string;
}

interface CoreValuesProps {
  className?: string;
}

export const CoreValues = ({ className = '' }: CoreValuesProps) => {
  const { t } = useLanguage();
  const values: Value[] = [
    {
      icon: Heart,
      title: "Unity & Brotherhood",
      guTitle: "એકતા અને ભાઈચારો",
      description:
        "We believe in the strength of collective action and mutual support. Every member is valued, and together we create a network of trust and solidarity that transcends geographical boundaries.",
      guDescription:
        "અમે સામૂહિક કાર્ય અને પરસ્પર સહયોગની શક્તિમાં વિશ્વાસ રાખીએ છીએ. દરેક સભ્યનું મહત્વ છે, અને સાથે મળીને અમે વિશ્વાસ અને એકતાનું એવું નેટવર્ક બનાવીએ છીએ જે ભૌગોલિક સીમાઓને પાર કરે છે.",
      color: "bg-primary",
    },
    {
      icon: ShieldCheck,
      title: "Integrity & Transparency",
      guTitle: "ઈમાનદારી અને પારદર્શિતા",
      description:
        "Honesty and ethical conduct form the foundation of our community. We maintain open communication, transparent governance, and accountability in all our initiatives.",
      guDescription:
        "ઈમાનદારી અને નૈતિક વર્તન અમારા સમુદાયનો આધારસ્તંભ છે. અમે તમામ પ્રવૃત્તિઓમાં ખુલ્લો સંવાદ, પારદર્શક વ્યવસ્થાપન અને જવાબદારી જાળવી રાખીએ છીએ.",
      color: "bg-indigo-400",
    },
    {
      icon: GraduationCap,
      title: "Education & Excellence",
      guTitle: "શિક્ષણ અને શ્રેષ્ઠતા",
      description:
        "We champion continuous learning and professional development, empowering members to achieve their highest potential.",
      guDescription:
        "અમે સતત શિક્ષણ અને વ્યાવસાયિક વિકાસને પ્રોત્સાહન આપીએ છીએ, જેથી દરેક સભ્ય પોતાની સંપૂર્ણ ક્ષમતાને પ્રાપ્ત કરી શકે.",
      color: "bg-accent",
    },
    {
      icon: Scale,
      title: "Justice & Settlement",
      guTitle: "ન્યાય અને સમાધાન",
      description:
        "Fair and impartial resolution of disputes ensures that every individual is heard and treated with equal respect, regardless of their status or background within the community.",
      guDescription:
        "દરેક વ્યક્તિને સમાન સન્માન અને નિષ્પક્ષતા સાથે સાંભળવામાં આવે તે અમારો સિદ્ધાંત છે. અમે સમુદાયમાં ન્યાયપૂર્ણ અને શાંતિપૂર્ણ સમાધાનને પ્રોત્સાહિત કરીએ છીએ.",
      color: "bg-slate-600",
    },
    {
      icon: HandHeart,
      title: "Social Service & Welfare",
      guTitle: "સામાજિક સેવા અને કલ્યાણ",
      description:
        "Community welfare drives our actions—from supporting members in need to broader social causes.",
      guDescription:
        "સમુદાયનું કલ્યાણ અમારી કામગીરીનું કેન્દ્રબિંદુ છે — જરૂરિયાતમંદ સભ્યોને સહાયથી લઈને વિશાળ સામાજિક કાર્યો સુધી.",
      color: "bg-amber-600",
    },
    {
      icon: Lightbulb,
      title: "Innovation & Progress",
      guTitle: "નવીનતા અને પ્રગતિ",
      description:
        "We embrace innovation and technology to keep our community forward-looking and relevant.",
      guDescription:
        "અમે નવીનતા અને ટેક્નોલોજીને સ્વીકારી અમારા સમુદાયને આગાહીપૂર્ણ અને સમયોચિત બનાવીએ છીએ.",
      color: "bg-emerald-600",
    },
  ];

  return (
    <section className={`bg-muted py-16 lg:py-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-accent/20 rounded-full mb-4 border border-accent/30">
            <p className="text-sm font-semibold text-accent">
              {t("Our Foundation", "અમારી પાયાની મૂલ્યો")}
            </p>
          </div>

          <h2 className="text-3xl lg:text-4xl font-serif font-bold mb-4">
            {t(
              "Core Values & Principles That Guide Us",
              "અમને માર્ગદર્શન આપતા મૂળભૂત મૂલ્યો અને સિદ્ધાંતો"
            )}
          </h2>

          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t(
              "These principles shape our culture, influence our decisions, and define how we grow together as a community.",
              "આ સિદ્ધાંતો અમારી સંસ્કૃતિને આકાર આપે છે, અમારા નિર્ણયોને પ્રભાવિત કરે છે અને સમાજ તરીકે અમારી સંયુક્ત વૃદ્ધિને દિશા આપે છે."
            )}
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
                {t(value.title, value.guTitle)}
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                {t(value.description, value.guDescription)}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
