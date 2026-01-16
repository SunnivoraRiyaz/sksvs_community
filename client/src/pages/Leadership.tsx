import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import { useLanguage } from "@/lib/language";

export interface BilingualTexts {
  en: string;
  gu: string;
}

interface LeaderProfile {
  name: BilingualTexts;
  designation: BilingualTexts;
  description: BilingualTexts;
  quote: string;
  initials: string;
}

interface BilingualText {
  en: string;
  gu: string;
}



const cityMap: Record<string, BilingualText> = {
  Una: { en: "Una", gu: "ઉના" },
  Delvada: { en: "Delvada", gu: "દેલવાડા" },
  Veraval: { en: "Veraval", gu: "વેરાવળ" },
  Patan: { en: "Patan", gu: "પાટણ" },
  Mangrol: { en: "Mangrol", gu: "માંગરોળ" },
  Junagadh: { en: "Junagadh", gu: "જૂનાગઢ" },
  Jetpur: { en: "Jetpur", gu: "જેતપુર" },
  Aurangabad: { en: "Aurangabad", gu: "ઔરંગાબાદ" },
};


const leaders: LeaderProfile[] = [
  {
    name: {
      en: "Janab Vora Haji Maqsud Bhai Haji Nurmohammad",
      gu: "જનાબ વોરા હાજી મક્સુદભાઈ હાજી નૂરમોહમ્મદ"
    },
    designation: {
      en: "President",
      gu: "પ્રમુખ"
    },
    description: {
      en: "A visionary leader with over sevral years of community service. Has spearheaded numerous educational and healthcare initiatives.",
      gu: "સમુદાય સેવા માટે અનેક વર્ષોનો અનુભવ ધરાવતા દ્રષ્ટિવાન નેતા. અનેક શૈક્ષણિક અને આરોગ્ય સેવાઓના કાર્યક્રમોનું નેતૃત્વ કર્યું છે."
    },
    quote: "Together we rise, together we prosper. Our strength lies in our unity.",
    initials: "SKSVS",
  },
  {
    name: {
      en: "Janab Vora Haji Ilyas Bhai Haji Ismail",
      gu: "જનાબ વોરા હાજી ઇલ્યાસભાઈ હાજી ઇસ્માઈલ"
    },
    designation: {
      en: "Vice-President",
      gu: "ઉપપ્રમુખ"
    },
    description: {
      en: "Instrumental in expanding SKSVS presence across 8 new cities in the past decade. Champion of youth engagement programs.",
      gu: "છેલ્લા દાયકામાં ૮ નવા શહેરોમાં SKSVSનું વિસ્તરણ કરવામાં મહત્વપૂર્ણ ભૂમિકા ભજવી છે. યુવા જોડાણ કાર્યક્રમોના આગેવાન છે."
    },
    quote: "Transparency and communication are the pillars of trust.",
    initials: "SKSVS",
  },
  {
    name: {
      en: "Janab Vora A.Rahman Bhai Haji M.Umar",
      gu: "જનાબ વોરા એ. રહેમાનભાઈ હાજી એમ. ઉમર"
    },
    designation: {
      en: "Secretary",
      gu: "સચિવ"
    },
    description: {
      en: "Manages organizational affairs with precision and dedication. Key architect of the digital transformation initiative.",
      gu: "સંસ્થાના કાર્યોને ચોકસાઈ અને સમર્પણ સાથે સંભાળે છે. ડિજિટલ ટ્રાન્સફોર્મેશન પહેલના મુખ્ય રચયિતા છે."
    },
    quote: "The youth of today are the leaders of tomorrow. We must invest in their future.",
    initials: "SKSVS",
  },
  {
    name: {
      en: "Janab Vora Mufti A.Matin Sahab Haji A.Gani",
      gu: "જનાબ વોરા મુફ્તિ એ. મતીન સાહેબ હાજી એ. ગની"
    },
    designation: {
      en: "Joint Secretary",
      gu: "સહ-સચિવ"
    },
    description: {
      en: "Ensures adherence to community guidelines and ethical standards. Mediates disputes with wisdom and fairness.",
      gu: "સમુદાયની માર્ગદર્શિકા અને નૈતિક ધોરણોનું પાલન સુનિશ્ચિત કરે છે. વિવાદોને સમજદારી અને ન્યાય સાથે ઉકેલે છે."
    },
    quote: "Service to humanity is the greatest service.",
    initials: "SKSVS",
  },
  {
    name: {
      en: "Janab Vora Mufti Iqbal Sahab Haji Anwar Hussain",
      gu: "જનાબ વોરા મુફ્તિ ઇકબાલ સાહેબ હાજી અનવર હુસેન"
    },
    designation: {
      en: "Treasurer",
      gu: "ખજાનચી"
    },
    description: {
      en: "Ensures financial integrity and accountability. Has implemented robust systems for transparent fund management.",
      gu: "આર્થિક પારદર્શિતા અને જવાબદારી સુનિશ્ચિત કરે છે. ફંડ વ્યવસ્થાપન માટે મજબૂત અને પારદર્શક સિસ્ટમો અમલમાં મૂકી છે."
    },
    quote: "Every contribution, no matter how small, creates ripples of change.",
    initials: "SKSVS",
  },
  {
    name: {
      en: "Janab Vora Haji Ilyas Bhai Haji Ismail",
      gu: "જનાબ વોરા હાજી ઇલ્યાસભાઈ હાજી ઇસ્માઈલ"
    },
    designation: {
      en: "Chairperson - Education",
      gu: "અધ્યક્ષ - શિક્ષણ"
    },
    description: {
      en: "Leads scholarship programs and educational guidance initiatives. Connected over 500 students with mentors.",
      gu: "સ્કોલરશિપ કાર્યક્રમો અને શૈક્ષણિક માર્ગદર્શન પહેલોનું નેતૃત્વ કરે છે. ૫૦૦થી વધુ વિદ્યાર્થીઓને માર્ગદર્શકો સાથે જોડ્યા છે."
    },
    quote: "Education is the most powerful tool for transformation.",
    initials: "SKSVS",
  },
  {
    name: {
      en: "Janab Vora Haji Afzal Bhai Haji Ibrahim",
      gu: "જનાબ વોરા હાજી અફઝલભાઈ હાજી ઇબ્રાહીમ"
    },
    designation: {
      en: "Chairperson - Healthcare",
      gu: "અધ્યક્ષ - આરોગ્ય સેવા"
    },
    description: {
      en: "Organizes health camps and facilitates medical assistance. Built a network of 200+ healthcare professionals.",
      gu: "આરોગ્ય શિબિરોનું આયોજન કરે છે અને તબીબી સહાય સુલભ બનાવે છે. ૨૦૦થી વધુ આરોગ્ય નિષ્ણાતોનું નેટવર્ક વિકસાવ્યું છે."
    },
    quote: "Health is wealth - we ensure no community member suffers alone.",
    initials: "SKSVS",
  },
  {
    name: {
      en: "Janab Vora Mufti A.Matin Sahab Haji A.Gani",
      gu: "જનાબ વોરા મુફ્તિ એ. મતીન સાહેબ હાજી એ. ગની"
    },
    designation: {
      en: "Chairperson - Welfare & Settlement",
      gu: "અધ્યક્ષ - કલ્યાણ અને સમાધાન"
    },
    description: {
      en: "Oversees welfare programs and emergency assistance. Available 24/7 for community members in need.",
      gu: "કલ્યાણ કાર્યક્રમો અને તાત્કાલિક સહાયની દેખરેખ રાખે છે. જરૂરિયાતમંદ સભ્યો માટે ૨૪/૭ ઉપલબ્ધ છે."
    },
    quote: "Justice must be swift, fair, and compassionate.",
    initials: "SKSVS",
  },
];

const leadersOfCities: { name: BilingualText; city: BilingualText }[] = [
  {
    name: {
      en: "Haji M. Zuberbhai Haji A. Istarbhai",
      gu: "હાજી એમ. ઝુબેરભાઈ હાજી અ.સત્ત્તારભાઈ"
    },
    city: { en: "Veraval", gu: "વેરાવળ" }
  },
  {
    name: {
      en: "Molvi A. Hamidbhai Haji A. Ajizbhai",
      gu: "મોલવી અ.હમીદભાઈ હાજી અ.અજીજબાઈ"
    },
    city: { en: "Mangrol", gu: "માંગરોળ" }
  },
  {
    name: {
      en: "Haji Arifbhai M. Yusufbhai",
      gu: "હાજી આરિફભાઈ એમ. યુસુફભાઈ"
    },
    city: { en: "Junagadh", gu: "જૂનાગઢ" }
  },
  {
    name: {
      en: "Aminbhai Ismailbhai",
      gu: "અમીનભાઈ ઇસ્માઈલભાઈ"
    },
    city: { en: "Jetpur", gu: "જેટપુર" }
  },
  {
    name: {
      en: "Haji A. Shakurbhai Muhammedbhai",
      gu: "હાજી અ.શકુરભાઈ મુહમ્મદભાઈ"
    },
    city: { en: "Patan", gu: "પાટણ" }
  },
  {
    name: {
      en: "Haji A. Latifbhai Ibrahimji",
      gu: "હાજી અ.લતીફભાઈ ઇબ્રાહીમજી"
    },
    city: { en: "Una", gu: "ઉના" }
  },
  {
    name: {
      en: "Imranbhai Pir Muhammedbhai",
      gu: "ઇમરાનભાઈ પીર મુહમ્મદભાઈ"
    },
    city: { en: "Delwada", gu: "દેલવાડા" }
  },
  {
    name: {
      en: "Haji Imtiyazbhai M. Rafiqbhai",
      gu: "હાજી ઇમ્તિયાઝભાઈ એમ. રફીકભાઈ"
    },
    city: { en: "Aurangabad", gu: "ઔરંગાબાદ" }
  }
];


const cityWiseCoordinators: { name: BilingualText; city: BilingualText }[] = [
  {
    name: {
      en: "Vora Maqsudbhai Haji Nurmuhammadbhai",
      gu: "વોરા મક્સુદભાઈ હાજી નૂરમુહમ્મદભાઈ"
    },
    city: { en: "Veraval", gu: "વેરાવળ" }
  },
  {
    name: {
      en: "Vora Haji Ilyasbhai Haji Ismailbhai",
      gu: "વોરા હાજી ઇલ્યાસભાઈ હાજી ઇસ્માઈલભાઈ"
    },
    city: { en: "Una", gu: "ઉના" }
  },
  {
    name: {
      en: "Vora A. Rahmanbhai Haji Mu. Umarbhai",
      gu: "વોરા અ.રહેમાનભાઈ હાજી મુ. ઉમરભાઈ"
    },
    city: { en: "Veraval", gu: "વેરાવળ" }
  },
  {
    name: {
      en: "Vora Mufti Matin Sahab Haji A. Ganibhai",
      gu: "વોરા મુફ્તિ મતીન સાહેબ હાજી અ.ગનીભાઈ"
    },
    city: { en: "Junagadh", gu: "જૂનાગઢ" }
  },
  {
    name: {
      en: "Vora Mufti Iqbal Sahab Haji Anwarhusainbhai",
      gu: "વોરા મુફ્તિ ઇકબાલ સાહેબ હાજી અનવરહુસૈનભાઈ"
    },
    city: { en: "Mangrol", gu: "માંગરોળ" }
  },
  {
    name: {
      en: "Vora Sarfarazbhai A. Gafarbhai",
      gu: "વોરા સરફરાજભાઈ અ.ગફારભાઈ"
    },
    city: { en: "Una", gu: "ઉના" }
  },
  {
    name: {
      en: "Vora Imtiyazbhai Haji Mu. Rafiqbhai",
      gu: "વોરા ઇમ્તિયાઝભાઈ હાજી મુ. રફીકભાઈ"
    },
    city: { en: "Junagadh", gu: "જૂનાગઢ" }
  },
  {
    name: {
      en: "Vora Haji Afzalbhai Haji Ibrahimbhai",
      gu: "વોરા હાજી અફઝલભાઈ હાજી ઇબ્રાહીમભાઈ"
    },
    city: { en: "Jetpur", gu: "જેટપુર" }
  },
  {
    name: {
      en: "Vora A. Shakurbhai Haji Mohammadbhai",
      gu: "વોરા અ.શકુરભાઈ હાજી મોહમ્મદભાઈ"
    },
    city: { en: "Patan", gu: "પાટણ" }
  },
  {
    name: {
      en: "Vora Haji Hanifbhai Ismailbhai",
      gu: "વોરા હાજી હનીફભાઈ ઇસ્માઈલભાઈ"
    },
    city: { en: "Veraval", gu: "વેરાવળ" }
  },
  {
    name: {
      en: "Vora Molvi A. Hamidbhai Haji A. Azizbhai",
      gu: "વોરા મોલવી અ.હમીદભાઈ હાજી અ.અજીજબાઈ"
    },
    city: { en: "Mangrol", gu: "માંગરોળ" }
  }
];


const generalMembersByCity: Record<
  string,
  { name: BilingualText }[]
> = {
  Una: [
    { name: { en: "Vora Haji Ilyasbhai Haji Ismailbhai", gu: "વોરા હાજી ઇલ્યાસભાઈ હાજી ઇસ્માઈલભાઈ" } },
    { name: { en: "Vora Sarfarazbhai A. Gafarbhai", gu: "વોરા સરફરાજભાઈ અ.ગફારભાઈ" } },
    { name: { en: "Vora Maqsudbhai Haji A. Gafarbhai", gu: "વોરા મક્સુદભાઈ હાજી અ.ગફારભાઈ" } },
    { name: { en: "Vora Imtiyazbhai A. Ganibhai", gu: "વોરા ઇમ્તિયાઝભાઈ અ.ગનીભાઈ" } },
    { name: { en: "Vora Altafbhai A. Shakurbhai", gu: "વોરા અલ્તાફભાઈ અ.શકુરભાઈ" } }
  ],

  Delvada: [
    { name: { en: "Vora Imranbhai Pir Muhammadbhai", gu: "વોરા ઇમરાનભાઈ પીર મુહમ્મદભાઈ" } },
    { name: { en: "Vora Yaqubbhai A. Rahmanbhai", gu: "વોરા યાકૂબભાઈ અ.રહેમાનભાઈ" } }
  ],

  Veraval: [
    { name: { en: "Vora Maqsudbhai Haji Nurmuhammadbhai", gu: "વોરા મક્સુદભાઈ હાજી નૂરમુહમ્મદભાઈ" } },
    { name: { en: "Vora A. Rahmanbhai Haji Mu. Umarbhai", gu: "વોરા અ.રહેમાનભાઈ હાજી મુ. ઉમરભાઈ" } },
    { name: { en: "Vora Haji Zuberbhai Haji A. Sattarbhai", gu: "વોરા હાજી ઝુબેરભાઈ હાજી અ.સત્તારભાઈ" } },
    { name: { en: "Vora Haji Hanifbhai Ismailbhai", gu: "વોરા હાજી હનીફભાઈ ઇસ્માઈલભાઈ" } },
    { name: { en: "Vora Hanifbhai Ibrahimbhai", gu: "વોરા હનીફભાઈ ઇબ્રાહીમભાઈ" } }
  ],

  Patan: [
    { name: { en: "Vora Haji A. Shakurbhai Haji Muhammadbhai", gu: "વોરા હાજી અ.શકુરભાઈ હાજી મુહમ્મદભાઈ" } },
    { name: { en: "Vora Zubairbhai Haji Mu. Umarbhai", gu: "વોરા જુબેરભાઈ હાજી મુ. ઉમરભાઈ" } }
  ],

  Mangrol: [
    { name: { en: "Vora Mufti Iqbal Sahab Haji Anwarhusainbhai", gu: "વોરા મુફ્તિ ઇકબાલ સાહેબ હાજી અનવરહુસૈનભાઈ" } },
    { name: { en: "Vora Molvi A. Hamidbhai Haji A. Azizbhai", gu: "વોરા મોલવી અ.હમીદભાઈ હાજી અ.અજીજબાઈ" } },
    { name: { en: "Vora Rafiqbhai Haji Gulam Hussain", gu: "વોરા રફીકભાઈ હાજી ગુલામ હુસેન" } },
    { name: { en: "Vora A. Khalidbhai Mu. Yusufbhai", gu: "વોરા અ.ખાલિદભાઈ મુ. યુસુફભાઈ" } },
    { name: { en: "Vora Mu. Siddiqbhai A. Sattarbhai", gu: "વોરા મુ. સિદ્દીકભાઈ અ.સત્તારભાઈ" } }
  ],

  Junagadh: [
    { name: { en: "Vora Mufti Matin Sahab Haji A. Ganibhai", gu: "વોરા મુફ્તિ મતીન સાહેબ હાજી અ.ગનીભાઈ" } },
    { name: { en: "Vora Imtiyazbhai Haji Mu. Rafiqbhai", gu: "વોરા ઇમ્તિયાઝભાઈ હાજી મુ. રફીકભાઈ" } },
    { name: { en: "Vora Haji A. Hakimbhai Haji A. Rahmanbhai", gu: "વોરા હાજી અ.હાકિમભાઈ હાજી અ.રહેમાનભાઈ" } },
    { name: { en: "Vora Haji A. Raufbhai Haji Yusufbhai", gu: "વોરા હાજી અ.રાઉફભાઈ હાજી યુસુફભાઈ" } },
    { name: { en: "Vora Shoebbhai Haji Abdullahbhai", gu: "વોરા શોએબભાઈ હાજી અબ્દુલ્લાહભાઈ" } },
    { name: { en: "Vora Haji Abdullahbhai Haji A. Rahmanbhai", gu: "વોરા હાજી અબ્દુલ્લાહભાઈ હાજી અ.રહેમાનભાઈ" } },
    { name: { en: "Vora Molvi Asifbhai Haji Arifbhai", gu: "વોરા મોલવી આસિફભાઈ હાજી આરીફભાઈ" } }
  ],

  Jetpur: [
    { name: { en: "Vora Haji Afzalbhai Haji Ibrahimbhai", gu: "વોરા હાજી અફઝલભાઈ હાજી ઇબ્રાહીમભાઈ" } },
    { name: { en: "Vora Haji Arifbhai Haji Ibrahimbhai", gu: "વોરા હાજી આરિફભાઈ હાજી ઇબ્રાહીમભાઈ" } },
    { name: { en: "Vora Riyazbhai Hafiz Ahmedbhai", gu: "વોરા રિયાઝભાઈ હાફિઝ અહમદભાઈ" } },
    { name: { en: "Vora Atiqbhai Mo. Aminbhai", gu: "વોરા અતિકભાઈ મો. અમીનભાઈ" } },
    { name: { en: "Vora Salmanbhai Haji A. Majidbhai", gu: "વોરા સલમાનભાઈ હાજી અ.મજીદભાઈ" } }
  ],

  Aurangabad: [
    { name: { en: "Vora Imtiyazbhai M. Rafiqbhai", gu: "વોરા ઇમ્તિયાઝભાઈ એમ. રફીકભાઈ" } },
    { name: { en: "Vora Ashfaqbhai M. Yusufbhai", gu: "વોરા અશફાકભાઈ એમ. યુસુફભાઈ" } }
  ]
};


const coordinatorSet = new Set(
  cityWiseCoordinators.map(
    (c) => `${c.name.en.toLowerCase()}|${c.city.en.toLowerCase()}`
  )
);



function LeaderCard({ leader, index }: { leader: LeaderProfile; index: number }) {
  const isEven = index % 2 === 0;

  const { t } = useLanguage();
  const bt = (text: BilingualText) => t(text.en, text.gu);

  return (
    <Card 
      className="card-hover border-0 shadow-lg overflow-hidden h-full" 
      data-testid={`card-leader-${leader.designation.en
        .toLowerCase()
        .replace(/\s+/g, '-')}`}
    >
      <CardContent className="p-0">
        <div className={`h-2 ${isEven ? 'bg-primary' : 'bg-accent'}`} />
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div
              className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 ${
                isEven
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-accent text-accent-foreground'
              }`}
            >
              <span className="font-serif font-bold text-lg">
                {leader.initials}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <span
                className={`inline-block px-2 py-0.5 rounded text-xs font-medium mb-2 ${
                  isEven
                    ? 'bg-primary/10 text-primary dark:text-white'
                    : 'bg-accent/20 text-accent-foreground dark:text-white'
                }`}
              >
                {bt(leader.designation)}
              </span>

              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                {bt(leader.name)}
              </h3>

              <p className="text-sm text-muted-foreground mb-4">
                {bt(leader.description)}
              </p>

              <div className="flex items-start gap-2 bg-muted/50 rounded-lg p-3">
                <Quote className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                <p className="text-sm italic text-muted-foreground">
                  "{leader.quote}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Leadership() {
  const { t } = useLanguage();
  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-primary dark:bg-black z-0" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-accent/20 z-10" />
        <div className="absolute inset-0 pattern-bg opacity-10 z-20" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 z-30">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl lg:text-6xl font-bold text-white mb-6">
              {t("Community Leadership", "સમુદાય નેતૃત્વ")}
            </h1>
            <div className="h-1.5 w-24 bg-accent mx-auto mb-6 rounded-full shadow-lg" />
            <p className="text-xl text-white/90 leading-relaxed">
              {t("Meet the dedicated individuals who guide our community with wisdom, integrity, and a vision for collective prosperity.", "સમજદાર, પ્રામાણિકતા અને સામૂહિક સમૃદ્ધિ માટેના વિઝન સાથે આપણા સમુદાયને માર્ગદર્શન આપનારા સમર્પિત વ્યક્તિઓને મળો.")}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {leaders.map((leader, index) => (
                <LeaderCard key={leader.name.en} leader={leader} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* LEFT TABLE */}
            <div className="rounded-xl shadow-lg overflow-hidden border border-primary/20">
              <div className="px-6 py-4 bg-primary text-primary-foreground">
                <h2 className="font-serif text-xl font-semibold">
                  {t("Leader of the Cities", "શહેરો ના પ્રમુખો")}
                </h2>
              </div>
              <table className="w-full text-sm">
                <thead className="bg-accent">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold text-accent-foreground uppercase text-xs tracking-wide">Person Name</th>
                    <th className="px-6 py-3 text-left font-semibold text-accent-foreground uppercase text-xs tracking-wide">City</th>
                  </tr>
                </thead>
                <tbody>
                  {leadersOfCities.map((row, index) => (
                    <tr key={index} className="border-t border-primary/10 hover:bg-primary/5 transition-colors">
                      <td className="px-6 py-3">{t(row.name.en, row.name.gu)}</td>
                      <td className="px-6 py-3">
                        <span className="inline-block rounded-full bg-accent/20 text-accent-foreground px-3 py-1 text-xs font-medium">
                          {t(row.city.en, row.city.gu)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* RIGHT TABLE */}
            <div className="rounded-xl shadow-lg overflow-hidden border border-primary/20">
              <div className="px-6 py-4 bg-primary text-primary-foreground">
                <h2 className="font-serif text-xl font-semibold">
                   {t("City-Wise Executive Member", "શહેર મુજબ કારોબારી સભ્ય")}
                </h2>
              </div>
              <table className="w-full text-sm">
                <thead className="bg-accent">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold text-accent-foreground uppercase text-xs tracking-wide">Person Name</th>
                    <th className="px-6 py-3 text-left font-semibold text-accent-foreground uppercase text-xs tracking-wide">City</th>
                  </tr>
                </thead>
                <tbody>
                  {cityWiseCoordinators.map((row, index) => (
                    <tr key={index} className="border-t border-primary/10 hover:bg-primary/5 transition-colors">
                      <td className="px-6 py-3">{t(row.name.en, row.name.gu)}</td>
                      <td className="px-6 py-3">
                        <span className="inline-block rounded-full bg-accent/20 text-accent-foreground px-3 py-1 text-xs font-medium">
                          {t(row.city.en, row.city.gu)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* SECTION TITLE */}
          <div className="mb-10 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground">
               {t("City-wise General & Executive Members", "શહેરવાર જનરલ અને કારોબારી સભ્યો")}
            </h2>
            <div className="h-1 w-24 bg-accent mx-auto mt-4 rounded-full" />
          </div>

          <div className="space-y-8">
            {Object.entries(generalMembersByCity).map(([city, members]) => (
              <div
                key={city}
                className="rounded-xl shadow-lg overflow-hidden border border-primary/20"
              >
                {/* CITY HEADER WITH COUNT */}
                <div className="bg-[#F4B400] px-6 py-3 flex items-center justify-between">
                  <h3 className="font-serif text-lg font-semibold text-black">
                    {t(
                      cityMap[city]?.en || city,
                      cityMap[city]?.gu || city
                    )}
                  </h3>

                  <span className="text-sm font-medium text-black/80">
                    {members.length} {t("Members", "સભ્યો")}
                  </span>
                </div>

                {/* MEMBERS LIST */}
                <ul className="divide-y divide-primary/10 bg-background">
                  {members.map((member, index) => {
                    const isCoordinator = coordinatorSet.has(
                      `${member.name.en.toLowerCase()}|${city.toLowerCase()}`
                    );

                    return (
                      <li
                        key={index}
                        className={`px-6 py-3 flex items-center justify-between transition-colors ${
                          isCoordinator
                            ? "bg-[#F4B400]/15 hover:bg-[#F4B400]/25"
                            : "hover:bg-primary/5"
                        }`}
                      >
                        <span
                          className={`font-medium ${
                            isCoordinator ? "text-black" : "text-foreground"
                          }`}
                        >
                          {t(member.name.en, member.name.gu)}
                        </span>

                        <span
                          className={`text-xs rounded-full px-3 py-1 font-semibold ${
                            isCoordinator
                              ? "bg-[#F4B400] text-black"
                              : "bg-primary/10 text-primary"
                          }`}
                        >
                          {isCoordinator
                            ? t("Executive Member", "કારોબારી સભ્ય")
                            : t("General Member", "જનરલ સભ્ય")}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>


    </Layout>
  );
}
