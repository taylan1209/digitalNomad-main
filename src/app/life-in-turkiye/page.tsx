"use client";

import Image from "next/image";
import { Inter } from "next/font/google";
import {
  Camera,
  Compass,
  HeartPulse,
  Plane,
  Sparkles,
  Sun,
  Wifi,
} from "lucide-react";
import type { FC, SVGProps } from "react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

type LifeCard = {
  title: string;
  subtitle: string;
  body: string;
  icon: FC<SVGProps<SVGSVGElement>>;
};

const lifeCards: LifeCard[] = [
  {
    title: "Morning stand-up by the Bosphorus",
    subtitle: "Istanbul / Karaköy",
    body: "Ultra-fast fiber internet, sea breeze, and ferries passing by… the perfect start before grabbing a specialty coffee in Galata.",
    icon: Wifi,
  },
  {
    title: "A sprint day with a sea break",
    subtitle: "Kaş / Çukurbağ",
    body: "Deep work session, a quick swim in turquoise waters, and a calm afternoon of code reviews with Mediterranean views.",
    icon: Compass,
  },
  {
    title: "Deep-focus café culture",
    subtitle: "Izmir / Alsancak",
    body: "Work from cozy cafés near the university district, and join evening meetups and mini-talks in vibrant coworking spaces.",
    icon: Sparkles,
  },
  {
    title: "Sunrise & planning ritual",
    subtitle: "Cappadocia / Göreme",
    body: "Watch hot-air balloons rise as you plan your day. Write, explore valleys, and recharge with magical landscapes.",
    icon: Sun,
  },
  {
    title: "Health check + remote working",
    subtitle: "Ankara / City Hospital",
    body: "Modern, efficient healthcare system + seamless remote work. Get your check-up and continue your day at a nearby cowork.",
    icon: HeartPulse,
  },
  {
    title: "Weekend road-trip hackathon",
    subtitle: "Mersin → Adana",
    body: "A beachside mini-hackathon, local cuisine, coastal drives, and productivity boosted by team energy and reliable hotspots.",
    icon: Plane,
  },
];


export default function LifeInTurkiyePage() {
  return (
    <main
      className={`${inter.className} relative min-h-screen overflow-hidden bg-slate-950 pb-16 pt-24 text-white`}
    >
      <div className="absolute inset-0">
        <Image
          src="/kolaj/linus-mimietz-a9bLObiMPJ4-unsplash.jpg"
          alt="Charming Istanbul street with tram"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/78 to-slate-950/88" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 md:px-6 lg:px-12">
        <header className="space-y-3">
          <p className="text-3xl md:text-4xl lg:text-5xl font-semibold uppercase tracking-[0.18em] text-sky-200">
            LIFE IN TÜRKİYE
          </p>

          <h1 className="text-3xl font-semibold leading-tight !text-white drop-shadow-lg md:text-4xl lg:text-5xl">
            Everyday life in Turkiye: from sea breaks to night festivals
          </h1>

          <p className="max-w-3xl text-base text-slate-100/85 md:text-lg">
            Start your stand-up by the Bosphorus, swim in Kaş during lunch,
            join inspiring meetups in İzmir, and explore stunning landscapes...
            
          </p>
        </header>

        <section className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {lifeCards.map((card) => (
            <article
              key={card.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/8 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/12 via-white/4 to-sky-500/8 opacity-90" />
              <div className="relative flex h-full flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-sky-100 shadow-inner shadow-sky-900/40">
                    <card.icon className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-white/85">{card.subtitle}</span>
                  </div>
                </div>
                <h2 className="text-lg font-semibold !text-white md:text-xl">
                  {card.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-100/85 md:text-base">
                  {card.body}
                </p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
