import {
  Rocket,
  CheckCircle,
  Eye,
  Star,
} from "lucide-react";
import { useLanguage } from "@/lib/language";

interface MissionVisionProps {
  className?: string;
}

export const MissionVision = ({ className = "" }: MissionVisionProps) => {
  const { t } = useLanguage();

  return (
    <section
      className={`bg-gradient-to-b from-background to-primary-dark py-16 lg:py-24 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">

          {/* ================= MISSION ================= */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#F5D37A] via-[#E6B65C] to-[#B8892E] rounded-2xl p-8 lg:p-12 text-[#2A1C00] shadow-[0_25px_70px_rgba(184,137,46,0.45)] border border-[#FFF1C1]/70 ring-1 ring-[#FFDFA0]/50">
            {/* Soft metallic overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/25 via-transparent to-black/10 pointer-events-none" />

            {/* Header */}
            <div className="relative flex items-center gap-4 mb-6">
              <div className="relative overflow-hidden w-16 h-16 bg-gradient-to-br from-[#F7DC8C] via-[#E6B65C] to-[#B8892E] rounded-xl flex items-center justify-center flex-shrink-0 shadow-[0_10px_30px_rgba(184,137,46,0.6)] border border-[#FFF1C1]/80">
                {/* Icon shine */}
                <span className="absolute inset-0 bg-gradient-to-tr from-white/35 via-transparent to-black/10 pointer-events-none" />
                <Rocket className="relative h-8 w-8 text-[#3B2600]" />
              </div>

              <h2 className="text-3xl lg:text-4xl font-headline font-bold text-[#3B2600]">
                {t("Our Mission", "અમારો હેતુ")}
              </h2>
            </div>

            {/* Content */}
            <div className="relative space-y-4">
              <p className="text-lg font-body leading-relaxed text-[#2A1C00]/95">
                {t(
                  "To create a thriving, interconnected community that preserves Kathiyawadi cultural heritage while empowering members through education, professional networking, and collective welfare initiatives.",
                  "કાઠિયાવાડી સાંસ્કૃતિક વારસાને જાળવી રાખતા અને શિક્ષણ, વ્યાવસાયિક નેટવર્કિંગ તથા સામૂહિક કલ્યાણ પહેલો દ્વારા સભ્યોને સશક્ત બનાવતો એક સક્રિય અને પરસ્પર જોડાયેલો સમુદાય ઊભો કરવો."
                )}
              </p>

              <div className="space-y-3 pt-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-[#8A5A00] flex-shrink-0 mt-1" />
                  <p className="font-body text-[#2A1C00]/90">
                    {t(
                      "Foster unity and brotherhood among all community members across Kathiyawad, Gujarat & India",
                      "કાઠિયાવાડ, ગુજરાત અને ભારતભરમાં તમામ સમુદાય સભ્યો વચ્ચે એકતા અને ભાઈચારું મજબૂત બનાવવું"
                    )}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-[#8A5A00] flex-shrink-0 mt-1" />
                  <p className="font-body text-[#2A1C00]/90">
                    {t(
                      "Provide platforms for professional growth and business collaboration",
                      "વ્યાવસાયિક વિકાસ અને વ્યવસાયિક સહકાર માટે મજબૂત પ્લેટફોર્મ પૂરા પાડવા"
                    )}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-[#8A5A00] flex-shrink-0 mt-1" />
                  <p className="font-body text-[#2A1C00]/90">
                    {t(
                      "Support educational advancement through scholarships and mentorship",
                      "શિષ્યવૃત્તિ અને માર્ગદર્શન દ્વારા શૈક્ષણિક પ્રગતિને પ્રોત્સાહન આપવું"
                    )}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-[#8A5A00] flex-shrink-0 mt-1" />
                  <p className="font-body text-[#2A1C00]/90">
                    {t(
                      "Preserve and promote Kathiyawadi traditions, language, and cultural practices",
                      "કાઠિયાવાડી પરંપરાઓ, ભાષા અને સાંસ્કૃતિક પ્રથાઓને જાળવી રાખવા અને પ્રોત્સાહિત કરવું"
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ================= VISION ================= */}
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 lg:p-12 text-foreground shadow-navy border border-accent/30">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent-dark rounded-xl flex items-center justify-center flex-shrink-0 shadow-golden">
                <Eye className="h-8 w-8 text-primary-dark" />
              </div>

              <h2 className="text-3xl lg:text-4xl font-headline font-bold">
                {t("Our Vision", "અમારી દૂરદર્શિતા")}
              </h2>
            </div>

            <div className="space-y-4">
              <p className="text-lg font-body leading-relaxed opacity-95">
                {t(
                  "To be the most progressive and inclusive Kathiyawadi community organization, recognized for excellence in cultural preservation, member empowerment, and social impact across generations.",
                  "સાંસ્કૃતિક સંરક્ષણ, સભ્ય સશક્તિકરણ અને પેઢીદર પેઢી સામાજિક પ્રભાવમાં શ્રેષ્ઠતા માટે ઓળખાતી, સૌથી પ્રગતિશીલ અને સર્વસમાવેશક કાઠિયાવાડી સમુદાય સંસ્થા બનવું."
                )}
              </p>

              <div className="space-y-3 pt-4">
                <div className="flex items-start gap-3">
                  <Star className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <p className="font-body">
                    {t(
                      "Become the definitive digital hub for all SKSVS community needs and services",
                      "SKSVS સમુદાયની તમામ જરૂરિયાતો અને સેવાઓ માટે એક સર્વગ્રાહી ડિજિટલ કેન્દ્ર બનવું"
                    )}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Star className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <p className="font-body">
                    {t(
                      "Establish 15+ regional chapters with active participation in every Sunnivora Samaj city",
                      "દરેક સુન્ની વોરા સમાજ શહેરમાં સક્રિય ભાગીદારી સાથે ૧૫+ પ્રાદેશિક શાખાઓ સ્થાપિત કરવી"
                    )}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Star className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <p className="font-body">
                    {t(
                      "Create sustainable welfare programs benefiting 1000+ community members annually",
                      "દર વર્ષે ૧૦૦૦+ સમુદાય સભ્યોને લાભ આપતા ટકાઉ કલ્યાણ કાર્યક્રમો વિકસાવવું"
                    )}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Star className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <p className="font-body">
                    {t(
                      "Build a legacy of cultural pride and professional excellence for future generations",
                      "આવતી પેઢીઓ માટે સાંસ્કૃતિક ગૌરવ અને વ્યાવસાયિક શ્રેષ્ઠતાની પરંપરા ઊભી કરવી"
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
