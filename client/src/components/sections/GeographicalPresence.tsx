"use client";

import { useState } from "react";
import { MapPin, Globe } from "lucide-react";
import { useLanguage } from "@/lib/language";

interface City {
  name: string;
  guName: string;
  members: number;
  coordinates: { lat: number; lng: number };
  state: string;
  guState: string;
}

interface GeographicalPresenceProps {
  className?: string;
}

export const GeographicalPresence = ({
  className = "",
}: GeographicalPresenceProps) => {
  const { t } = useLanguage();
  const [selectedCity, setSelectedCity] = useState<City | null>(null);

  const cities: City[] = [
    {
      name: "Junagadh",
      guName: "જૂનાગઢ",
      members: 420,
      state: "Gujarat",
      guState: "ગુજરાત",
      coordinates: { lat: 21.5222, lng: 70.4579 },
    },
    {
      name: "Jetpur",
      guName: "જેતપુર",
      members: 310,
      state: "Gujarat",
      guState: "ગુજરાત",
      coordinates: { lat: 21.7548, lng: 70.6231 },
    },
    {
      name: "Veraval",
      guName: "વેરાવળ",
      members: 520,
      state: "Gujarat",
      guState: "ગુજરાત",
      coordinates: { lat: 20.9159, lng: 70.3629 },
    },
    {
      name: "Una",
      guName: "ઉના",
      members: 260,
      state: "Gujarat",
      guState: "ગુજરાત",
      coordinates: { lat: 20.8232, lng: 71.0379 },
    },
    {
      name: "Diu",
      guName: "દિયુ",
      members: 120,
      state: "Gujarat",
      guState: "ગુજરાત",
      coordinates: { lat: 20.7141, lng: 70.9879 },
    },
    {
      name: "Delwada",
      guName: "દેલવાડા",
      members: 90,
      state: "Gujarat",
      guState: "ગુજરાત",
      coordinates: { lat: 20.7831, lng: 70.9895 },
    },
    {
      name: "Mangrol",
      guName: "માંગરોળ",
      members: 230,
      state: "Gujarat",
      guState: "ગુજરાત",
      coordinates: { lat: 21.1220, lng: 70.1149 },
    },
    {
      name: "Prabhas Patan",
      guName: "પ્રભાસ પાટણ",
      members: 180,
      state: "Gujarat",
      guState: "ગુજરાત",
      coordinates: { lat: 20.8890, lng: 70.4010 },
    },
    {
      name: "Surat",
      guName: "સુરત",
      members: 600,
      state: "Gujarat",
      guState: "ગુજરાત",
      coordinates: { lat: 21.1702, lng: 72.8311 },
    },
    {
      name: "Ahmedabad",
      guName: "અમદાવાદ",
      members: 750,
      state: "Gujarat",
      guState: "ગુજરાત",
      coordinates: { lat: 23.0225, lng: 72.5714 },
    },
    {
      name: "Himmatnagar",
      guName: "હિંમતનગર",
      members: 140,
      state: "Gujarat",
      guState: "ગુજરાત",
      coordinates: { lat: 23.5989, lng: 72.9666 },
    },
    {
      name: "Surendranagar",
      guName: "સુરેન્દ્રનગર",
      members: 200,
      state: "Gujarat",
      guState: "ગુજરાત",
      coordinates: { lat: 22.7271, lng: 71.6486 },
    },
    {
      name: "Vanakbara",
      guName: "વનકબારા",
      members: 60,
      state: "Gujarat",
      guState: "ગુજરાત",
      coordinates: { lat: 20.7667, lng: 71.0 },
    },

    // Maharashtra exception
    {
      name: "Aurangabad",
      guName: "ઔરંગાબાદ",
      members: 180,
      state: "Maharashtra",
      guState: "મહારાષ્ટ્ર",
      coordinates: { lat: 19.8762, lng: 75.3433 },
    },
  ];

  return (
    <section className={`bg-muted py-16 lg:py-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <p className="text-sm font-semibold text-primary">
              {t("Gujarat-Centric Network", "ગુજરાત કેન્દ્રિત નેટવર્ક")}
            </p>
          </div>

          <h2 className="text-3xl lg:text-4xl font-serif font-bold mb-4">
            {t("Our Geographical Presence", "અમારી ભૌગોલિક હાજરી")}
          </h2>

          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t(
              "Strong roots across Kathiyawad and Gujarat, with extended presence in Maharashtra.",
              "કાઠિયાવાડ અને ગુજરાતમાં મજબૂત પાયો, મહારાષ્ટ્રમાં વિસ્તૃત હાજરી સાથે"
            )}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* City List */}
          <div className="space-y-5">
            {cities.map((city) => (
              <div
                key={city.name}
                onClick={() => setSelectedCity(city)}
                className={`bg-card rounded-xl p-6 shadow-md cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg ${
                  selectedCity?.name === city.name ? "ring-2 ring-primary" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-primary-foreground" />
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold">
                        {t(city.name, city.guName)}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {t(city.state, city.guState)}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">
                      {city.members}+
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t("Members", "સભ્યો")}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Summary */}
            <div className="bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl p-6 border border-accent/30">
              <div className="flex items-center gap-3 mb-3">
                <Globe className="h-6 w-6 text-accent" />
                <h4 className="text-lg font-semibold">
                  {t("Overall Reach", "કુલ પહોંચ")}
                </h4>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-2xl font-bold">14+</p>
                  <p className="text-sm text-muted-foreground">
                    {t("Cities", "શહેરો")}
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-bold">1</p>
                  <p className="text-sm text-muted-foreground">
                    {t("State Core", "રાજ્ય આધાર")}
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-bold">4K+</p>
                  <p className="text-sm text-muted-foreground">
                    {t("Members", "સભ્યો")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="bg-card rounded-xl overflow-hidden shadow-lg sticky top-24">
            <div className="p-6 border-b">
              <h3 className="text-xl font-semibold">
                {selectedCity
                  ? selectedCity.name
                  : t("India Map", "ભારતનો નકશો")}
              </h3>

              <p className="text-sm text-muted-foreground">
                {selectedCity
                  ? `${selectedCity.members}+ ${t("members", "સભ્યો")} · ${selectedCity.state}`
                  : t("Select a city to view details", "વિગત જોવા માટે શહેર પસંદ કરો")}
              </p>
            </div>

            <div className="relative w-full h-[500px]">
              <iframe
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${
                  selectedCity
                    ? `${selectedCity.coordinates.lat},${selectedCity.coordinates.lng}`
                    : "20.5937,78.9629"
                }&z=${selectedCity ? "9" : "5"}&output=embed`}
                className="border-0"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
