import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-serif font-bold text-xl">S</span>
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold">SKSVS</h3>
                <p className="text-sm opacity-80">Community Portal</p>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Samast Kathiyawad Sunnivora Samaj - United in purpose, strong in community.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: "/about", label: "About Us" },
                { href: "/leadership", label: "Leadership" },
                { href: "/experts", label: "Experts Directory" },
                { href: "/announcements", label: "Announcements" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-sm opacity-80 hover:opacity-100 transition-opacity cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 opacity-80 mt-0.5 flex-shrink-0" />
                <span className="text-sm opacity-80">Kathiyawad Region, Gujarat, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 opacity-80 flex-shrink-0" />
                <span className="text-sm opacity-80">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 opacity-80 flex-shrink-0" />
                <span className="text-sm opacity-80">info@sksvs.org</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Twitter, label: "Twitter" },
                { icon: Instagram, label: "Instagram" },
                { icon: Youtube, label: "YouTube" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  data-testid={`link-${social.label.toLowerCase()}`}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/20 text-center">
          <p className="text-sm opacity-70">
            © {new Date().getFullYear()} Samast Kathiyawad Sunnivora Samaj. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
