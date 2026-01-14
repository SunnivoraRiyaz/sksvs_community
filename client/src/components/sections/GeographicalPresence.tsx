"use client";

import { useState } from "react";
import { MapPin, Globe } from "lucide-react";

interface City {
  name: string;
  members: number;
  coordinates: { lat: number; lng: number };
  state: string;
}

interface GeographicalPresenceProps {
  className?: string;
}

export const GeographicalPresence = ({ className = "" }: GeographicalPresenceProps) => {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);

  const cities: City[] = [
    { name: "Junagadh", members: 420, state: "Gujarat", coordinates: { lat: 21.5222, lng: 70.4579 } },
    { name: "Jetpur", members: 310, state: "Gujarat", coordinates: { lat: 21.7548, lng: 70.6231 } },
    { name: "Veraval", members: 520, state: "Gujarat", coordinates: { lat: 20.9159, lng: 70.3629 } },
    { name: "Una", members: 260, state: "Gujarat", coordinates: { lat: 20.8232, lng: 71.0379 } },
    { name: "Diu", members: 120, state: "Gujarat", coordinates: { lat: 20.7141, lng: 70.9879 } },
    { name: "Delwada", members: 90, state: "Gujarat", coordinates: { lat: 20.7831, lng: 70.9895 } },
    { name: "Mangrol", members: 230, state: "Gujarat", coordinates: { lat: 21.1220, lng: 70.1149 } },
    { name: "Prabhas Patan", members: 180, state: "Gujarat", coordinates: { lat: 20.8890, lng: 70.4010 } },
    { name: "Surat", members: 600, state: "Gujarat", coordinates: { lat: 21.1702, lng: 72.8311 } },
    { name: "Ahmedabad", members: 750, state: "Gujarat", coordinates: { lat: 23.0225, lng: 72.5714 } },
    { name: "Himmatnagar", members: 140, state: "Gujarat", coordinates: { lat: 23.5989, lng: 72.9666 } },
    { name: "Surendranagar", members: 200, state: "Gujarat", coordinates: { lat: 22.7271, lng: 71.6486 } },
    { name: "Vanakbara", members: 60, state: "Gujarat", coordinates: { lat: 20.7667, lng: 71.0000 } },

    // Maharashtra exception
    { name: "Aurangabad", members: 180, state: "Maharashtra", coordinates: { lat: 19.8762, lng: 75.3433 } },
  ];

  return (
    <section className={`bg-muted py-16 lg:py-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <p className="text-sm font-semibold text-primary">Gujarat-Centric Network</p>
          </div>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold mb-4">
            Our Geographical Presence
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Strong roots across Kathiyawad and Gujarat, with extended presence in Maharashtra.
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
                      <h3 className="text-lg font-semibold">{city.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {city.state}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{city.members}+</p>
                    <p className="text-xs text-muted-foreground">Members</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Summary */}
            <div className="bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl p-6 border border-accent/30">
              <div className="flex items-center gap-3 mb-3">
                <Globe className="h-6 w-6 text-accent" />
                <h4 className="text-lg font-semibold">Overall Reach</h4>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-2xl font-bold">14+</p>
                  <p className="text-sm text-muted-foreground">Cities</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">1</p>
                  <p className="text-sm text-muted-foreground">State Core</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">4K+</p>
                  <p className="text-sm text-muted-foreground">Members</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="bg-card rounded-xl overflow-hidden shadow-lg sticky top-24">
            <div className="p-6 border-b">
              <h3 className="text-xl font-semibold">
                {selectedCity ? selectedCity.name : "India Map"}
              </h3>
              <p className="text-sm text-muted-foreground">
                {selectedCity
                  ? `${selectedCity.members}+ members · ${selectedCity.state}`
                  : "Select a city to view details"}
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
