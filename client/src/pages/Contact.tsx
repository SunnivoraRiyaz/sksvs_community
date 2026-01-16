import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, MapPin, Clock, Send, Code, Github, Linkedin, MessageCircle, CodeXmlIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/language";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    guTitle: "ઇમેલ",
    value: "info@sksvs.in",
    guValue: "info@sksvs.in",
    description: "For general inquiries",
    guDescription: "સામાન્ય પૂછપરછ માટે",
  },
  {
    icon: Phone,
    title: "Phone",
    guTitle: "ફોન",
    value: "+91 98765 43210",
    guValue: "+૯૧ ૯૮૭૬૫ ૪૩૨૧૦",
    description: "Sat-Sun, 10 AM - 10 PM",
    guDescription: "શનિ–રવિ, સવારે ૧૦ થી રાત્રે ૧૦ વાગ્યા સુધી",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    guTitle: "વોટ્સએપ",
    value: "+91 98765 12345",
    guValue: "+૯૧ ૯૮૭૬૫ ૧૨૩૪૫",
    description: "SKSVS Official WhatsApp Number",
    guDescription: "SKSVS નો અધિકૃત વોટ્સએપ નંબર",
  },
  {
    icon: CodeXmlIcon,
    title: "Website Current Status",
    guTitle: "વેબસાઇટની હાલની સ્થિતિ",
    value: "Under Development",
    guValue: "વિકાસ પ્રક્રિયામાં",
    description: "-----",
    guDescription: "-----",
  },
];

const developers = [
  {
    name: "Riyaz Sunnivora",
    guName: "રિયાઝ સુન્નીવોરા",
    role: "Web Developer",
    guRole: "વેબ ડેવલપર",
    email: "riyaz786@sksvs.com",
    github: "riyazsunnivora",
    linkedin: "sunnivorariyaz",
  },
  {
    name: "Mahir Sodagar",
    guName: "માહિર સોદાગર",
    role: "MERN Stack Developer",
    guRole: "મર્ન સ્ટેક ડેવલપર",
    email: "mahir786@sksvs.com",
    github: "sodagar_mahir",
    linkedin: "mahirvora",
  },
];

export default function Contact() {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for your message. We will get back to you soon.",
    });
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-primary dark:bg-black z-0" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-accent/20 z-10" />
        <div className="absolute inset-0 pattern-bg opacity-10 z-20" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 z-30">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl lg:text-6xl font-bold text-white mb-6">
              {t("Contact & Enquiries", "સંપર્ક અને પૂછપરછ")}
            </h1>
            <div className="h-1.5 w-24 bg-accent mx-auto mb-6 rounded-full shadow-lg" />
            <p className="text-xl text-white/90 leading-relaxed">
              {t("Have questions or feedback? We'd love to hear from you. Reach out through any of the channels below.", "પ્રશ્નો અથવા રજૂઆત છે? તમારા બધા જ સૂચનો આવકાર્ય છે. નીચેના કોઈપણ માધ્યમ દ્વારા સંપર્ક કરો.")}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactInfo.map((item, index) => (
              <Card key={item.title} className="border-0 shadow-md text-center card-hover" data-testid={`card-contact-${index}`}>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {t(item.title, item.guTitle)}
                  </h3>
                  <p className="text-primary font-medium">{t(item.value, item.guValue)}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {t(item.description, item.guDescription)}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                   {t("Send us a Message", "અમને સંદેશો મોકલો")}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        {t("Full Name", "પૂરું નામ")}
                      </Label>
                      <Input
                        id="name"
                        placeholder={t("Your name", "તમારું નામ")}
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                        data-testid="input-name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">
                        {t("Email Address", "ઇ-મેલ એડ્રેસ")}
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                        data-testid="input-email"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">
                        {t("Phone Number", "ફોન નંબર")}
                      </Label>
                      <Input
                        id="phone"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        data-testid="input-phone"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">
                        {t("Subject", "વિષય")}
                      </Label>
                      <Select
                        value={formData.subject}
                        onValueChange={(value) =>
                          setFormData({ ...formData, subject: value })
                        }
                      >
                        <SelectTrigger id="subject" data-testid="select-subject">
                          <SelectValue placeholder={t("Select subject", "વિષય પસંદ કરો")} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">
                            {t("General Inquiry", "સામાન્ય પૂછપરછ")}
                          </SelectItem>
                          <SelectItem value="membership">
                            {t("Membership", "સભ્યતા")}
                          </SelectItem>
                          <SelectItem value="scholarship">
                            {t("Scholarship", "શિષ્યવૃત્તિ")}
                          </SelectItem>
                          <SelectItem value="event">
                            {t("Event Related", "કાર્યક્રમ સંબંધિત")}
                          </SelectItem>
                          <SelectItem value="feedback">
                            {t("Feedback", "પ્રતિસાદ")}
                          </SelectItem>
                          <SelectItem value="complaint">
                            {t("Complaint", "ફરિયાદ")}
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">
                      {t("Message", "સંદેશ")}
                    </Label>
                    <Textarea
                      id="message"
                      placeholder={t("Write your message here...", "અહીં તમારો સંદેશ લખો...")}
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                      data-testid="textarea-message"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full gap-2"
                    data-testid="button-submit"
                  >
                    <Send className="h-4 w-4" />
                    {t("Send Message", "સંદેશ મોકલો")}
                  </Button>
                </form>

              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card className="border-0 shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-primary to-primary/80 p-6">
                  <h2 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
                    <Code className="h-6 w-6" />
                     {t("Developers", "વિકાસકર્તાઓ")}
                  </h2>
                  <p className="text-white/80 text-sm mt-1">
                    {t("The team behind this community portal", "આ કોમ્યુનિટી પોર્ટલ ની વિકાસકર્તા ટીમ")}
                  </p>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    {developers.map((dev, index) => (
                      <div 
                        key={dev.name} 
                        className="flex items-start gap-4"
                        data-testid={`card-developer-${index}`}
                      >
                        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                          <span className="font-serif font-bold text-lg text-accent-foreground">
                            {dev.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground">{t(dev.name, dev.guName)}</h3>
                          <p className="text-sm text-muted-foreground mb-2">{t(dev.role, dev.guRole)}</p>
                          <div className="flex flex-wrap gap-3">
                            <a 
                              href={`mailto:${dev.email}`}
                              className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                            >
                              <Mail className="h-3 w-3" />
                              {dev.email}
                            </a>
                            <a 
                              href="#"
                              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                            >
                              <Github className="h-3 w-3" />
                              GitHub
                            </a>
                            <a 
                              href="#"
                              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                            >
                              <Linkedin className="h-3 w-3" />
                              LinkedIn
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-muted/50">
                <CardContent className="p-6">
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-3">
                     {t("Response Time", "પ્રતિક્રિયા માં લાગતો સમય")}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                     {t("We typically respond to all inquiries within 24-48 hours during business days. For urgent matters, please call us directly during day hours.", "અમે સામાન્ય રીતે કામકાજના દિવસોમાં 24-48 કલાકની અંદર બધી પૂછપરછનો જવાબ આપીએ છીએ. તાત્કાલિક બાબતો માટે, કૃપા કરીને દિવસ દરમિયાન સીધો અમારો સંપર્ક કરો.")}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
