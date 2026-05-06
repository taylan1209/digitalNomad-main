"use client";

import Image from "next/image";
import { Inter } from "next/font/google";
import {
  Camera,
  MapPin,
  Sparkles,
  Sun,
  Umbrella,
  HeartPulse,
} from "lucide-react";
import type { FC, SVGProps } from "react";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

type CultureCard = {
  title: string;
  subtitle: string;
  body: string;
  icon: FC<SVGProps<SVGSVGElement>>;
};

const cultureCards: CultureCard[] = [
  {
    title: "Retro Sunday breakfast + weekly plan",
    subtitle: "Istanbul / Moda",
    body: "Menemen, simit, endless tea; conversation and a Notion sprint list on the same table, wrapped with a seaside walk.",
    icon: Camera,
  },
  {
    title: "Lunch break in historic streets",
    subtitle: "Izmir / Kemeraltı",
    body: "Street food and photos in old hans; clear your inbox over coffee by the Kordon.",
    icon: Sparkles,
  },
  {
    title: "Meditation under the balloons",
    subtitle: "Cappadocia / Göreme",
    body: "A short meditation as balloons rise, then a mini check-in and deep focus session.",
    icon: Sun,
  },
  {
    title: "Festival pause and design market",
    subtitle: "Kaş / Old Bazaar",
    body: "Heads-down day, then street music, design stalls, and local flavors in the evening.",
    icon: Umbrella,
  },
  {
    title: "Cowork to tavern conversations",
    subtitle: "Ankara / Tunalı",
    body: "After meetings, the roadmap moves to a meyhane table—culture and work blend in one chat.",
    icon: HeartPulse,
  },
  {
    title: "Coffee break in historic hans",
    subtitle: "Diyarbakır / Old City",
    body: "Coffee in stone inns, tea by the city walls; step out of Zoom into a thousand-year texture.",
    icon: MapPin,
  },
];

export default function CultureInTurkiyePage() {
  return (
    <main className={`${inter.className} relative min-h-screen overflow-hidden bg-slate-950 pb-16 pt-24 text-white`}>
      <div className="absolute inset-0">
        <Image
          src="/kolaj/linus-mimietz-5fgSX6qJ6KM-unsplash.jpg"
          alt="Grand Bazaar with carpets"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/82 via-slate-900/76 to-slate-950/88" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 md:px-6 lg:px-12">
        <header className="space-y-3">
          <p className="text-3xl font-semibold uppercase tracking-[0.18em] text-sky-200 md:text-4xl lg:text-5xl">
            CULTURE IN TÜRKİYE
          </p>
          <h1 className="text-3xl font-semibold leading-tight !text-white drop-shadow-lg md:text-4xl lg:text-5xl">
            Nomad moments woven into Türkiye’s culture
          </h1>
          <p className="max-w-3xl text-base text-white md:text-lg">
            Long breakfasts, historic streets, festival breaks, and coffee in old hans...
          </p>
        </header>

        <section className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {cultureCards.map((card) => (
            <article
              key={card.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/8 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/12 via-white/6 to-amber-400/10 opacity-95" />
              <div className="relative flex h-full flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-amber-100 shadow-inner shadow-amber-900/40">
                    <card.icon className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-white/85">{card.subtitle}</span>
                  </div>
                </div>
                <h2 className="text-lg font-semibold !text-white md:text-xl">{card.title}</h2>
                <p className="text-sm leading-relaxed text-slate-100/85 md:text-base">{card.body}</p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
