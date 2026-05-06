"use client";

import Image from "next/image";
import { Inter } from "next/font/google";
import { ShieldCheck, Wallet, Plane, Compass, Sun, HeartPulse } from "lucide-react";
import type { FC, SVGProps } from "react";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

type CostCard = {
  title: string;
  subtitle: string;
  body: string;
  icon: FC<SVGProps<SVGSVGElement>>;
};

const costCards: CostCard[] = [
  {
    title: "One month, three cities",
    subtitle: "Istanbul + Izmir + Mersin",
    body: "Week 1 cowork in Istanbul, week 2 house-share in Izmir, week 3 an affordable flat in Mersin.",
    icon: ShieldCheck,
  },
  {
    title: "Daily budget basket",
    subtitle: "Big-city average",
    body: "Specialty coffee + day-pass cowork + dinner at a local spot + transit: all in a single planned day.",
    icon: Wallet,
  },
  {
    title: "Flight + bus combo trips",
    subtitle: "From Istanbul",
    body: "Affordable domestic flight plus bus to Cappadocia or the Med for quick, budget-friendly escapes.",
    icon: Plane,
  },
  {
    title: "Co-living saves 20–40%",
    subtitle: "Izmir, Antalya, Mersin",
    body: "Rent a room, share common areas; rent, bills, and internet drop while community grows.",
    icon: Compass,
  },
  {
    title: "Groceries + eating out balance",
    subtitle: "Coastal town",
    body: "Some days home cooking, some days local diners; coffee mostly at cowork or at home.",
    icon: Sun,
  },
  {
    title: "Health and extras",
    subtitle: "Big city + coast",
    body: "Private health insurance, check-ups, gym/yoga, transit, and concert/festival tickets all planned into the budget.",
    icon: HeartPulse,
  },
];

export default function CostOfLivingInTurkiyePage() {
  return (
    <main className={`${inter.className} relative min-h-screen overflow-hidden bg-slate-950 pb-16 pt-24 text-white`}>
      <div className="absolute inset-0">
        <Image
          src="/kolaj/southeastern-turkiye.jpg"
          alt="Sunset landscape in Türkiye"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/82 via-slate-900/76 to-slate-950/90" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 md:px-6 lg:px-12">
        <header className="space-y-3">
          <p className="text-3xl font-semibold uppercase tracking-[0.18em] text-sky-200 md:text-4xl lg:text-5xl">
            COST OF LIVING IN TÜRKİYE
          </p>
          <h1 className="text-3xl font-semibold leading-tight !text-white drop-shadow-lg md:text-4xl lg:text-5xl">
            Budgeting Türkiye: balance city, coast, and travel
          </h1>
          <p className="max-w-3xl text-base text-white md:text-lg">
            From rent and co-living to transport, health, and social life...
          </p>
        </header>

        <section className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {costCards.map((card) => (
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
