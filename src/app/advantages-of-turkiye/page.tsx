"use client";

import Image from "next/image";
import { Inter } from "next/font/google";
import {
  ArrowUpRight,
  BadgeCheck,
  Compass,
  HeartPulse,
  Laptop2,
  Plane,
  ShieldCheck,
  Sun,
  Wifi,
  Coffee,
} from "lucide-react";
import type { FC, SVGProps } from "react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

type AdvantageCard = {
  title: string;
  subtitle: string;
  body: string;
  icon: FC<SVGProps<SVGSVGElement>>;
};

type TouristSimOption = {
  operator: string;
  plan: string;
  headline: string;
  benefits: string[];
  href: string;
  accentClassName: string;
};

const advantageCards: AdvantageCard[] = [
  {
    title: "Strategic time-zone overlap",
    subtitle: "GMT+3 / Global teams",
    body: "Türkiye gives remote workers useful overlap with Europe, the Middle East, North Africa, and parts of Asia during a normal workday.",
    icon: Compass,
  },
  {
    title: "A flight hub between continents",
    subtitle: "Istanbul + regional airports",
    body: "Major airports connect Europe, Asia, and the Middle East, while domestic flights make weekend city or coast trips practical.",
    icon: Plane,
  },
  {
    title: "Four-season lifestyle choice",
    subtitle: "Coast, city, mountain",
    body: "You can choose Mediterranean beaches, Aegean towns, big-city energy, ski routes, plateaus, or quiet historic districts without leaving the country.",
    icon: Sun,
  },
  {
    title: "Accessible daily life",
    subtitle: "Transport + services",
    body: "Public transport, delivery apps, local markets, private clinics, banks, and service providers make daily routines manageable for long stays.",
    icon: ShieldCheck,
  },
  {
    title: "Culture and wellbeing after work",
    subtitle: "Food, history, community",
    body: "Ancient sites, festivals, Turkish breakfast, seaside walks, wellness options, and social cafe culture keep life outside work active and varied.",
    icon: HeartPulse,
  },
  {
    title: "Vibrant workspace culture",
    subtitle: "Coworking + cafes",
    body: "Find modern coworking spaces, comfortable cafes designed for deep work, and high-speed internet infrastructure in major cities and coastal hubs.",
    icon: Coffee,
  },
];

const touristSimOptions: TouristSimOption[] = [
  {
    operator: "Turkcell",
    plan: "Tourist Welcome Pack",
    headline: "20GB for a 28-day work trip",
    benefits: [
      "20GB internet",
      "200 domestic minutes",
      "Unlimited WhatsApp messaging",
    ],
    href: "https://www.turkcell.com.tr/kampanyalar/mobil-hat-data-hatti-kampanyalari/yeni-turkcell-musterisi/tourist-welcome-pack",
    accentClassName: "from-[#ffd447] to-[#20cbfc]",
  },
  {
    operator: "Vodafone",
    plan: "Türkiye'ye Hoş Geldin",
    headline: "20GB plus social messaging",
    benefits: [
      "20GB internet",
      "750 minutes and 250 SMS",
      "WhatsApp, Telegram and Messenger focus",
    ],
    href: "https://www.vodafone.com.tr/tarifeler/yabanci-turist-sim-karti?q=turist&p=1",
    accentClassName: "from-[#e60000] to-[#ff7a59]",
  },
  {
    operator: "TürkTelekom",
    plan: "Tourist Welcome Packages",
    headline: "Choose 10GB, 25GB, 50GB or 75GB",
    benefits: [
      "10GB for short stays",
      "25GB and 50GB for 28-day routines",
      "75GB for data-heavy 15-day trips",
    ],
    href: "https://www.turktelekom.com.tr/en/prepaid-tourist-sim-turkey",
    accentClassName: "from-[#19c8ff] to-[#7c3aed]",
  },
];

export default function AdvantagesOfTurkiyePage() {
  return (
    <main
      className={`${inter.className} relative min-h-screen overflow-hidden bg-slate-950 pb-16 pt-24 text-white`}
    >
      <div className="absolute inset-0">
        <Image
          src="/kolaj/in-and-around-istanbul.jpg"
          alt="Istanbul skyline and historic city view"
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
            ADVANTAGES OF TÜRKİYE
          </p>
          <h1 className="text-3xl font-semibold leading-tight !text-white drop-shadow-lg md:text-4xl lg:text-5xl">
            Advantages of Türkiye for digital nomads
          </h1>
          <p className="max-w-3xl text-base text-white md:text-lg">
            A practical base with global access, reliable work routines, rich
            daily life, and many different climates within easy reach.
          </p>
        </header>

        <section className="relative overflow-hidden rounded-[28px] border border-cyan-200/20 bg-white/[0.09] shadow-[0_28px_90px_rgba(0,0,0,0.36)] backdrop-blur-xl">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_0%,rgba(94,215,255,0.28),transparent_30%),radial-gradient(circle_at_92%_12%,rgba(227,10,23,0.22),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.18),rgba(255,255,255,0.04))]" />
          <div className="relative grid gap-7 p-5 sm:p-6 lg:grid-cols-[0.95fr_1.55fr] lg:p-8">
            <div className="flex flex-col justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-100/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100">
                  <Wifi className="h-4 w-4" />
                  Remote-work connectivity
                </div>
                <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-tight !text-white md:text-4xl">
                  Tourist SIM options that keep your workday online
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-100/85 md:text-lg">
                  Compare Turkcell, Vodafone and TürkTelekom before buying at
                  the airport or a local store. Package prices and activation
                  rules change, so use the official operator pages as the live
                  source.
                </p>
              </div>


            </div>

            <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-slate-950/35 lg:grid-cols-3 lg:divide-x lg:divide-white/10">
              {touristSimOptions.map((option) => (
                <div
                  key={option.operator}
                  className="relative flex min-h-[260px] flex-col gap-5 border-b border-white/10 p-5 last:border-b-0 lg:border-b-0"
                >
                  <div
                    className={`pointer-events-none absolute inset-x-5 top-0 h-1 rounded-full bg-gradient-to-r ${option.accentClassName}`}
                  />
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/60">
                      {option.operator}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold !text-white">
                      {option.plan}
                    </h3>
                    <p className="mt-3 text-sm font-semibold text-cyan-100">
                      {option.headline}
                    </p>
                  </div>

                  <ul className="space-y-2 text-sm leading-relaxed text-slate-100/85">
                    {option.benefits.map((benefit) => (
                      <li key={benefit} className="flex gap-2">
                        <BadgeCheck className="mt-0.5 h-4 w-4 flex-none text-cyan-100" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex">
                    <a
                      href={option.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold !text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-50"
                    >
                      Check live price
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {advantageCards.map((card) => (
            <article
              key={card.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/8 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/12 via-white/6 to-red-400/10 opacity-95" />
              <div className="relative flex h-full flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-red-100 shadow-inner shadow-red-900/40">
                    <card.icon className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-white/85">
                      {card.subtitle}
                    </span>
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
