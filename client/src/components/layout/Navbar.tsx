import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, Users, Home, Info, UserCircle, Megaphone, FileText, Phone, Languages, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImg from "@assets/SKSVS_logo_updated_1768226448715.png";
import { useLanguage } from "@/lib/language";
import { useTheme } from "next-themes";

const navLinks = [
  { href: "/", label: "Home", guLabel: "હોમ", icon: Home },
  { href: "/about", label: "About", guLabel: "અમારા વિશે", icon: Info },
  { href: "/leadership", label: "Leadership", guLabel: "નેતૃત્વ", icon: UserCircle },
  { href: "/experts", label: "Experts Directory", guLabel: "નિષ્ણાતોની ડિરેક્ટરી", icon: Users },
  { href: "/announcements", label: "Announcements", guLabel: "જાહેરાતો", icon: Megaphone },
  { href: "/meetings", label: "Meeting Reports", guLabel: "મીટિંગ રિપોર્ટ્સ", icon: FileText },
  { href: "/contact", label: "Contact", guLabel: "સંપર્ક", icon: Phone },
];

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-24">
          <Link href="/" data-testid="link-home-logo">
            <div className="flex items-center gap-3 cursor-pointer">
              <img src={logoImg} alt="SKSVS Logo" className="w-12 h-12 lg:w-16 lg:h-16 object-contain" />
              <div className="hidden sm:block">
                <h1 className="font-serif text-lg lg:text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent leading-tight">SKSVS</h1>
                <p className="text-xs text-muted-foreground font-medium">{t("Community Portal", "સમુદાય પોર્ટલ")}</p>
              </div>
            </div>
          </Link>

          <div className="hidden xl:flex items-center gap-1">
            <nav className="flex items-center gap-1.5 mr-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link key={link.href} href={link.href}>
                    <span
                      data-testid={`nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        location === link.href
                          ? "bg-primary/10 text-primary border-b-2 border-accent"
                          : "text-foreground/70 hover:text-primary hover:bg-muted"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {t(link.label, link.guLabel)}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 border-l pl-4 ml-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                data-testid="button-theme-toggle"
                className="text-primary hover:text-accent"
              >
                {mounted && (theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />)}
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setLanguage(language === 'en' ? 'gu' : 'en')}
                className="gap-2 border-primary/20 hover:border-accent hover:text-accent font-bold"
                data-testid="button-language-toggle"
              >
                <Languages className="h-4 w-4 text-accent" />
                {language === 'en' ? 'ગુજરાતી' : 'English'}
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="text-primary"
            >
              {mounted && (theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />)}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === 'en' ? 'gu' : 'en')}
              data-testid="button-language-toggle-mobile"
              className="font-bold text-primary"
            >
              {language === 'en' ? 'ગુ' : 'EN'}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              data-testid="button-mobile-menu"
              className="text-primary"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {isOpen && (
          <nav className="xl:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link key={link.href} href={link.href}>
                    <span
                      onClick={() => setIsOpen(false)}
                      data-testid={`mobile-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                      className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                        location === link.href
                          ? "bg-primary/10 text-primary"
                          : "text-foreground/70 hover:text-primary hover:bg-muted"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      {t(link.label, link.guLabel)}
                    </span>
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
