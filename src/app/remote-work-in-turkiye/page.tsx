"use client";

import Image from "next/image";
import { Inter } from "next/font/google";
import { Wifi, ShieldCheck, Compass, Plane, HeartPulse, Laptop2 } from "lucide-react";
import type { FC, SVGProps } from "react";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

type RemoteCard = {
  title: string;
  subtitle: string;
  body: string;
  icon: FC<SVGProps<SVGSVGElement>>;
};

const remoteCards: RemoteCard[] = [
  {
    title: "Time-zone bridge",
    subtitle: "Istanbul / Remote hub",
    body: "Morning stand-up with Europe, afternoon calls with MENA; GMT+3 keeps overlap wide.",
    icon: Wifi,
  },
  {
    title: "Quiet focus in a coastal town",
    subtitle: "Antalya / Cowork",
    body: "Silent rooms and phone booths; beach walk on breaks, back to fiber-fast meetings.",
    icon: ShieldCheck,
  },
  {
    title: "Fully async product flow",
    subtitle: "İzmir / Ev + Cowork",
    body: "Notion, GitHub, Slack—3–4 hours overlap is enough; evening seaside walk, then code review.",
    icon: Compass,
  },
  {
    title: "Live rural, meet urban",
    subtitle: "Ege / Köy + Şehir",
    body: "Easy domestic travel: two days in the city for in-person, the rest online from nature.",
    icon: Plane,
  },
  {
    title: "Nights with US, days with Europe",
    subtitle: "Kapadokya / Ev ofis",
    body: "Support team covers Europe in the evening, US late night; recharge at sunrise over balloons.",
    icon: HeartPulse,
  },
  {
    title: "Community after meetings",
    subtitle: "Mersin / Coastal cowork",
    body: "After a packed online day, join community meet-ups; freelancers and remotes grow their network.",
    icon: Laptop2,
  },
];

export default function RemoteWorkInTurkiyePage() {
  return (
    <main className={`${inter.className} relative min-h-screen overflow-hidden bg-slate-950 pb-16 pt-24 text-white`}>
      <div className="absolute inset-0">
        <Image
          src="/kolaj/aegean-turkiye.jpg"
          alt="Working on the Aegean coast"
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
            REMOTE WORK IN TÜRKİYE
          </p>
          <h1 className="text-3xl font-semibold leading-tight !text-white drop-shadow-lg md:text-4xl lg:text-5xl">
            Remote work in Türkiye: fast, stable, flexible
          </h1>
          <p className="max-w-3xl text-base text-white md:text-lg">
            Time-zone advantage, fiber infrastructure, and active communities...
          </p>
        </header>

        <section className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {remoteCards.map((card) => (
            <article
              key={card.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/8 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/12 via-white/6 to-sky-400/10 opacity-95" />
              <div className="relative flex h-full flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-sky-100 shadow-inner shadow-sky-900/40">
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
