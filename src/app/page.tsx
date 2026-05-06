"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Satisfy, Inter, Playfair_Display } from "next/font/google";
import type { FC, FormEvent, SVGProps } from "react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Camera,
  Compass,
  HeartPulse,
  MapPin,
  Plane,
  ShieldCheck,
  Sparkles,
  Sun,
  Umbrella,
  Wifi,
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Bot,
  Loader2,
  MessageCircle,
  Send,
  BadgeCheck,
} from "lucide-react";

import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, isFirebaseReady } from "@/lib/firebase";
import { nomadChatCopy, type LocaleCode } from "@/data/nomadChatContent";

type NavItem = { id: string; label: string };
type SliderCard = {
  title: string;
  body: string;
  vibe: string;
  accent: string;
  image: string;
  link?: string;
};
type DestinationCard = {
  city: string;
  title: string;
  intro: string;
  stay: string;
  eat: string;
  doText: string;
  climate: string;
  image: string;
  href: string;
};
type Benefit = {
  title: string;
  body: string;
  icon: FC<SVGProps<SVGSVGElement>>;
};
type LocationPin = {
  name: string;
  note: string;
  left: string;
  top: string;
};
type GalleryShot = {
  src: string;
  label: string;
  tag: string;
};
type NomadGroup = {
  title: string;
  tag: string;
  body: string;
  href: string;
  logo: string;
  logoFrameClassName: string;
};

type TemptationCard = {
  id: string;
  title: string;
  frontTag: string;
  backText: string;
  icon: FC<SVGProps<SVGSVGElement>>;
  href: string;
};

type ChatMessage = {
  sender: "bot" | "user";
  text: string;
};

type TouristSimOption = {
  operator: string;
  plan: string;
  headline: string;
  benefits: string[];
  href: string;
  accentClassName: string;
};

const getStringField = (value: unknown, key: string) => {
  if (typeof value !== "object" || value === null || !(key in value)) {
    return undefined;
  }

  const field = (value as Record<string, unknown>)[key];
  return typeof field === "string" ? field : undefined;
};

const satisfy = Satisfy({ subsets: ["latin"], weight: "400", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

const TurkiyeWord: FC<{ className?: string }> = ({ className = "" }) => (
  <span className={`${inter.className} inline-block ${className}`}>
    {"Türkiye".split("").map((char, i) => (
      <span
        key={i}
        className="inline-block bg-gradient-to-b from-[#ff0000] via-[#ff4d4d] to-[#ffffff] bg-clip-text text-transparent"
      >
        {char}
      </span>
    ))}
  </span>
);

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

const navItems: NavItem[] = [
  { id: "why", label: "Why Türkiye ?" },
  { id: "locations", label: "Cities" },
  { id: "popular-destinations", label: "Popular Destinations" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact Us" },
  { id: "gallery", label: "Working from TR" },
];

const benefits: Benefit[] = [
  {
    title: "Sea, sun and four real seasons",
    body:
      "Clock out and be at the sea in under an hour, escape to the mountains at the weekend or enjoy snowy cities in the east – Turkiye lets you choose your climate with a short trip.",
    icon: Sun,
  },
  {
    title: "Comfortable life at a human budget",
    body:
      "Fresh food, vibrant local markets, cafes on every corner and a wide range of housing options make it possible to live well while still saving or investing in your future.",
    icon: HeartPulse,
  },
  {
    title: "Fast internet and remote-work friendly",
    body:
      "Fiber connections in major cities, strong 4.5G mobile coverage, laptop-friendly cafés and growing coworking spaces make it easy to stay online and productive.",
    icon: Wifi,
  },
  {
    title: "Cafe culture you can actually live in",
    body:
      "From seaside promenades to old town streets, working from a café is a normal part of daily life. It’s easy to find a warm, social atmosphere instead of working alone at home.",
    icon: Camera,
  },
  {
    title: "A flight hub between three continents",
    body:
      "With Istanbul and other major airports connecting Europe, Asia and the Middle East, weekend trips and international meetups are often just a short direct flight away.",
    icon: Plane,
  },
  {
    title: "Culture that never stops surprising you",
    body:
      "Ancient cities, local festivals, live music, street food and UNESCO sites – in Turkiye, your after-work hours and days off can feel like a mini city break every week.",
    icon: Sparkles,
  },
];

const sliderCards: SliderCard[] = [
  {
    title: "Rhythm of Marmara",
    body: "24/7 coworks around Istanbul, metro access, and Bosphorus-view focus corners.",
    vibe: "City energy",
    accent: "from-[#1239d0] to-[#5ed7ff]",
    image:
      "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1400&q=80",
    link: "#locations",
  },
  {
    title: "Aegean & Mediterranean coast",
    body: "Fiber by the sea in İzmir, Bodrum, Kaş; morning swim, noon stand-up, sunset wrap-up.",
    vibe: "Coastal mode",
    accent: "from-[#0fb8b3] to-[#ffd447]",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1400&q=80",
    link: "#locations",
  },
  {
    title: "Calm of Central Anatolia",
    body: "Quiet neighborhood offices in Ankara and Cappadocia, silent rooms, and fast trains to nearby cities.",
    vibe: "Balanced tempo",
    accent: "from-[#f97316] to-[#ffd447]",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=80",
    link: "#locations",
  },
  {
    title: "Green Black Sea",
    body: "Fresh air and fiber spots on the plateaus of Trabzon and Rize; midday forest walks included.",
    vibe: "Nature escape",
    accent: "from-[#0ea5e9] to-[#22c55e]",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=80",
    link: "#locations",
  },
  {
    title: "Peaks of the East",
    body: "Mountain air around Erzurum and Van, winter sports, and calm cowork spaces for a refreshing workday.",
    vibe: "High altitude",
    accent: "from-[#6366f1] to-[#0fb8b3]",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
    link: "#locations",
  },
  {
    title: "Flavors of the Southeast",
    body: "Stone-mansion coworks in Gaziantep, Mardin, Diyarbakır; spice-scented streets and lively nights.",
    vibe: "Flavor + culture",
    accent: "from-[#f42d59] to-[#ffd447]",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80",
    link: "#locations",
  },
];

const popularDestinations: DestinationCard[] = [
  {
    city: "İstanbul",
    title: "discover & work from İstanbul",
    intro:
      "A global business hub, a cultural crossroads and a city where the workday can move between historic districts, Bosphorus ferries and modern shared offices.",
    stay:
      "Choose Sultanahmet or Beyoğlu for history, Şişli-Mecidiyeköy and Levent-Maslak for central business access, or Kadıköy and Üsküdar for Asian-side daily life.",
    eat:
      "Street food, classic lokantas, world cuisine and fine dining all sit close together, from simit and balık ekmek to Bosphorus-view restaurants.",
    doText:
      "Work from shared offices on both sides of the city, then use ferries, museums, forests, concerts and derby nights to fill the rest of the day.",
    climate:
      "Warm, humid summers; cool, wet winters; and mild spring/autumn seasons that suit long city walks.",
    image: "/kolaj/in-and-around-istanbul.jpg",
    href: "https://digitalnomads.goturkiye.com/discover-work-from-istanbul",
  },
  {
    city: "Dalaman",
    title: "discover & work from Dalaman",
    intro:
      "A quieter Aegean base with direct European flights, turquoise coastline, nature breaks and enough infrastructure to work without losing the escape feeling.",
    stay:
      "Long-stay hotels, boutique stays and short or long-term rentals around the district center keep the setup flexible.",
    eat:
      "Aegean cooking leads with fresh produce, olive oil, seafood, blue crab, herbs, goat dairy and local pine honey.",
    doText:
      "Use Sarıgerme Beach, Ekincik Bay, boat trips, nearby ancient sites and Dalaman River rafting as the after-work menu.",
    climate:
      "Long, hot summers and mild winters; spring and autumn are especially useful for sightseeing and outdoor sports.",
    image: "/kolaj/arthur-shuraev-vZLwx1pBk3A-unsplash.jpg",
    href: "https://digitalnomads.goturkiye.com/discover-work-from-dalaman",
  },
  {
    city: "İzmir",
    title: "discover & work from İzmir",
    intro:
      "A sunny Aegean city shaped by sea air, ferry routines, a long coastline, Blue Flag beaches and ancient stories close to the urban center.",
    stay:
      "The city mixes large hotels, boutique options and central neighborhoods with easy access to restaurants, the coast and transport.",
    eat:
      "Start with boyoz, gevrek, kumru and lokma, then follow the route toward Urla vineyards, Alaçatı tables and Michelin-listed kitchens.",
    doText:
      "Walk Kordon and Karşıyaka, visit the Clock Tower and Kızlarağası Hanı, ride the historic elevator or take short trips to Foça, Urla, Alaçatı and Çeşme.",
    climate:
      "Mediterranean weather brings hot, dry summers and mild, wet winters, with many sunny workdays year-round.",
    image: "/kolaj/aegean-turkiye.jpg",
    href: "https://digitalnomads.goturkiye.com/discover-work-from-izmir",
  },
  {
    city: "Marmaris",
    title: "discover & work from Marmaris",
    intro:
      "Where the Mediterranean meets the Aegean, Marmaris combines pine forests, turquoise water, a marina rhythm and plenty of land and sea activities.",
    stay:
      "Beachfront resorts, boutique hotels and apartments around the bay give different budgets a practical base.",
    eat:
      "Expect olive-oil dishes, regional herbs, stuffed marrow blooms, seafood and the local honey tied to the surrounding pine forests.",
    doText:
      "Visit Marmaris Castle, cross to Sedir Island, swim at Turunç, take a gulet cruise, cycle marked forest routes or end the night near Bar Street.",
    climate:
      "More than 300 sunny days, warm dry summers and mild winters keep it active beyond the peak season.",
    image: "/kolaj/greg-jurgajtis-2NyNF1mrYGY-unsplash.jpg",
    href: "https://digitalnomads.goturkiye.com/discover-and-work-from-marmaris",
  },
  {
    city: "Bodrum",
    title: "discover & work from Bodrum",
    intro:
      "A polished Turkaegean base with charming neighborhoods, marinas, ancient remains, turquoise bays, nightlife and a strong hospitality scene.",
    stay:
      "Five-star hotels, Turkish hotel chains, boutique stays and luxury resorts offer spas, private beaches, pools and premium services.",
    eat:
      "Olives, olive oil, seafood, herbs, citrus and vineyard routes shape the table, with Bodrum now on the Michelin Guide's Türkiye map.",
    doText:
      "Move between Gümbet, Bitez and Türkbükü beaches, Bodrum Castle, the Underwater Museum, the Mausoleum ruins and blue cruise routes.",
    climate:
      "Hot, dry summers and pleasantly mild winters make the peninsula comfortable across much of the year.",
    image: "/kolaj/engin-bilgic-jEuTD_oO26Q-unsplash.jpg",
    href: "https://digitalnomads.goturkiye.com/discover-and-work-from-bodrum",
  },
  {
    city: "Antalya",
    title: "discover & work from Antalya",
    intro:
      "A Turkish Riviera city where sea, sun, ancient history, forests and the Taurus Mountains sit in the same daily frame.",
    stay:
      "Resort areas combine beaches with restaurants, golf, wellness centers and family amenities for a comfortable long stay.",
    eat:
      "Taste citrus jams, Antalya-style shish köfte, tahinli piyaz, grouper and yanık dondurma.",
    doText:
      "Walk through Hadrian's Gate into Kaleiçi, take marina cruises, visit Perge, Phaselis, Olympos, Kekova, Simena, Aspendos and the Antalya Museum.",
    climate:
      "Around 300 sunny days, a long summer season and hundreds of Blue Flag beaches make outdoor plans easy.",
    image: "/kolaj/01-trekking-hiking-routes-desktop-kapak.jpg",
    href: "https://digitalnomads.goturkiye.com/discover-and-work-from-antalya",
  },
  {
    city: "Fethiye",
    title: "discover & work from Fethiye",
    intro:
      "A Lycian coast favorite that balances a tranquil town base with blue bays, yacht routes, pine-clad hills and high-adrenaline breaks.",
    stay:
      "Luxury resorts, guesthouses and central stays offer access to beaches, historic sites and the nightlife around town.",
    eat:
      "Local produce, olive oil, spices and daily seafood keep meals fresh and light without losing flavor.",
    doText:
      "Use the waterfront, Ölüdeniz and Kıdrak, Butterfly Valley, Kabak Bay, Saklıkent Canyon and Babadağ paragliding to reset after work.",
    climate:
      "Mediterranean warmth brings more than 300 sunny days, hot summers and mild winter escapes.",
    image: "/kolaj/jirayu-koontholjinda-Kf8qyXqoRRg-unsplash.jpg",
    href: "https://digitalnomads.goturkiye.com/discover-and-work-from-fethiye",
  },
];

const locationPins: LocationPin[] = [
  { name: "İstanbul", note: "24/7 energy", left: "56%", top: "40%" },
  { name: "İzmir", note: "Aegean breeze", left: "32%", top: "52%" },
  { name: "Bodrum", note: "Sailing + cowork", left: "30%", top: "60%" },
  { name: "Kaş / Fethiye", note: "Diving + kite", left: "36%", top: "65%" },
  { name: "Antalya", note: "Coastal hub", left: "44%", top: "68%" },
  { name: "Kapadokya", note: "Sunrise balloons", left: "68%", top: "48%" },
  { name: "Ankara", note: "Central offices", left: "57%", top: "46%" },
  { name: "Trabzon", note: "Green routes", left: "78%", top: "36%" },
  { name: "Mersin", note: "Quiet coast", left: "60%", top: "65%" },
];

const galleryShots: GalleryShot[] = [
  {
    // Kapadokya – senin seçtiğin yerel fotoğraf
    src: "/kolaj/marco-d-abramo-HT5iYoFqf9M-unsplash.jpg",
    label: "Kapadokya",
    tag: "Sunrise",
  },
  {
    // Ege sahili – yerel fotoğraf
    src: "/kolaj/jirayu-koontholjinda-Kf8qyXqoRRg-unsplash.jpg",
    label: "Aegean coast",
    tag: "Easy evening",
  },
  {
    // İstanbul cafe – yerel fotoğraf
    src: "/kolaj/oscar-ramirez-PgqhLXmmlUM-unsplash.jpg",
    label: "Turkish cafe",
    tag: "Deep work",
  },
  {
    // Likya kıyıları – yerel fotoğraf
    src: "/kolaj/greg-jurgajtis-2NyNF1mrYGY-unsplash.jpg",
    label: "Lycia coast",
    tag: "Sea break",
  },
  {
    // Anadolu – yerel fotoğraf
    src: "/kolaj/zeki-okur-kgiBmBW2FQY-unsplash.jpg",
    label: "Anatolia",
    tag: "Wide horizons",
  },

  // Diğerleri aynı kalacak:
  {
    src: "/kolaj/shridhar-gupta-dZxQn4VEv2M-unsplash.jpg",
    label: "Cowork",
    tag: "New team",
  },
  {
    src: "/kolaj/arthur-shuraev-vZLwx1pBk3A-unsplash.jpg",
    label: "Kaş",
    tag: "Boat meeting",
  },
  {
    src: "/kolaj/engin-bilgic-jEuTD_oO26Q-unsplash.jpg",
    label: "Aegean islands",
    tag: "Island hopping",
  },
];

const nomadGroups: NomadGroup[] = [
  {
    title: "Nomads.com",
    tag: "GLOBAL CITY + COMMUNITY PLATFORM",
    body: "One of the best-known nomad communities for comparing cities, finding remote workers nearby, joining chats, and following meetups around the world.",
    href: "https://nomads.com/",
    logo: "/nomad-groups/nomads.svg",
    logoFrameClassName:
      "right-[-42px] top-[-42px] h-48 w-48 -rotate-6 sm:h-56 sm:w-56",
  },
  {
    title: "WiFi Tribe",
    tag: "CURATED TRAVEL COMMUNITY",
    body: "A selective community for remote professionals who want to live, work, and travel together in month-long coliving chapters.",
    href: "https://wifitribe.co/",
    logo: "/nomad-groups/wifi-tribe.png",
    logoFrameClassName:
      "right-[-38px] bottom-[-46px] h-52 w-52 rotate-6 sm:h-60 sm:w-60",
  },
  {
    title: "Global Nomad Pass",
    tag: "GLOBAL NOMAD ACCESS",
    body: "A global nomad platform for discovering remote-work friendly destinations, community access, and practical resources for location-independent life.",
    href: "https://globalnomadpass.com/",
    logo: "/nomad-groups/global-nomad-pass.png",
    logoFrameClassName:
      "right-[-48px] top-[-30px] h-52 w-52 rotate-12 sm:h-64 sm:w-64",
  },
  {
    title: "Remote Year",
    tag: "STRUCTURED WORK-TRAVEL PROGRAMS",
    body: "A strong option for remote workers who prefer organized travel programs, built-in community, workspace support, and curated local experiences.",
    href: "https://www.remoteyear.com/",
    logo: "/nomad-groups/remote-year.svg",
    logoFrameClassName:
      "right-[-36px] top-[-64px] h-72 w-44 rotate-6 sm:h-80 sm:w-52",
  },
  {
    title: "Hacker Paradise",
    tag: "COWORKATION FOR BUILDERS",
    body: "A community-oriented travel program for developers, founders, designers, and remote workers who want focused work plus shared exploration.",
    href: "https://www.hackerparadise.org/",
    logo: "/nomad-groups/hacker-paradise.png",
    logoFrameClassName:
      "right-[-88px] bottom-[-28px] h-32 w-80 -rotate-6 sm:h-40 sm:w-96",
  },
  {
    title: "Outsite",
    tag: "COLIVING MEMBERSHIP NETWORK",
    body: "A global coliving network built for remote workers, with member houses, work-ready spaces, and community events in popular destinations.",
    href: "https://www.outsite.co/",
    logo: "/nomad-groups/outsite.png",
    logoFrameClassName:
      "right-[-34px] bottom-[-36px] h-52 w-52 rotate-12 sm:h-60 sm:w-60",
  },
];


const applySteps = [
  {
    title: "Fast application",
    text: "Apply for the digital nomad visa with your passport, accommodation plan, and 12-month income proof.",
  },
  {
    title: "7 business-day response",
    text: "Online review; if documents are missing, you’ll get one upload request.",
  },
  {
    title: "Arrival prep",
    text: "E-signature, health insurance matching, and online residence appointment — all digital.",
  },
];

const heroBanner =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80";

const heroTopImage = "/kolaj/shridhar-gupta-dZxQn4VEv2M-unsplash.jpg";
const applicationRequirementsUrl =
  "https://digitalnomads.goturkiye.com/application-requirements-for-digital-nomad-visa-and-short-term-residence";

const temptationCards: TemptationCard[] = [
  {
    id: "life",
    title: "Life in Türkiye",
    frontTag: "Daily life",
    backText:
      "From Istanbul rooftops to the bays of Kaş; morning stand-up, noon sea break, evening cowork meetups – a flowing nomad routine.",
    icon: Camera,
    href: "/life-in-turkiye",
  },
  {
    id: "culture",
    title: "Culture in Türkiye",
    frontTag: "Culture & experience",
    backText:
      "Long Turkish breakfasts, historic streets, festival nights, and street food that shape every cultural touchpoint.",
    icon: Sparkles,
    href: "/culture-in-turkiye",
  },
  {
    id: "remote",
    title: "Remote work in Türkiye",
    frontTag: "Work style",
    backText:
      "Time-zone advantage, cowork spaces, quiet rooms, and infrastructure that works with async teams.",
    icon: Wifi,
    href: "/remote-work-in-turkiye",
  },
  {
    id: "cost",
    title: "Cost of living in Türkiye",
    frontTag: "Budget & cost",
    backText:
      "Realistic nomad budgets putting rent, cowork, coffee, healthcare, and social life in one table.",
    icon: ShieldCheck,
    href: "/cost-of-living-in-turkiye",
  },
  {
    id: "advantages",
    title: "Advantages of Türkiye",
    frontTag: "Strategic advantages",
    backText:
      "Time-zone overlap, strong transport links, diverse climates, rich culture, healthcare access, and remote-work infrastructure in one country.",
    icon: Compass,
    href: "/advantages-of-turkiye",
  },
];

const temptationBackgrounds: Record<string, string> = {
  life:
    "/kolaj/linus-mimietz-a9bLObiMPJ4-unsplash.jpg", // daily life
  culture:
    "/kolaj/linus-mimietz-5fgSX6qJ6KM-unsplash.jpg",   // culture & street
  remote:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80", // cowork / work
  cost:
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80", // city & budget
};

const detectLocaleFromText = (text: string): LocaleCode => {
  if (/[А-Яа-яЁё]/.test(text)) return "ru";
  const lower = text.toLowerCase();
  if (/[çğıöşü]/.test(lower) || /(merhaba|nasıl|türkiye|vize)/.test(lower)) {
    return "tr";
  }
  return "en";
};

const ChatWidget: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [locale, setLocale] = useState<LocaleCode>("en");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const messagesRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const copy = nomadChatCopy[locale];

  const sendMessage = async (preset?: string) => {
    if (isSending) return;

    const text = (preset ?? input).trim();
    if (!text) return;

    const detected = detectLocaleFromText(text);
    setLocale(detected);

    const newMessages: ChatMessage[] = [...messages, { sender: "user" as const, text }];
    setMessages(newMessages);
    setInput("");
    setIsSending(true);

    try {
      const response = await fetch("/api/nomad-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: detected,
          messages: newMessages.slice(-8).map((m) => ({
            role: m.sender === "bot" ? "assistant" : "user",
            content: m.text,
          })),
        }),
      });

      const data: unknown = await response.json().catch(() => null);
      const responseError = getStringField(data, "error");

      if (!response.ok) {
        const serverError =
          responseError ||
          (typeof data === "string" ? data : "") ||
          `Request failed with status ${response.status}`;
        throw new Error(serverError);
      }

      const reply = getStringField(data, "reply");

      if (!reply) {
        throw new Error(
          responseError || "Bot yanıtı alınamadı / No reply received."
        );
      }

      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
    } catch (error) {
      const reason =
        error instanceof Error ? error.message : "Beklenmeyen bir hata oluştu.";
      const fallback =
        detected === "tr"
          ? `Şu anda yanıt veremiyorum: ${reason}`
          : detected === "ru"
            ? `Сейчас не могу ответить: ${reason}`
            : `I can't respond right now: ${reason}`;

      setMessages((prev) => [...prev, { sender: "bot", text: fallback }]);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (isSending) return;
      void sendMessage();
    }
  };

  useEffect(() => {
    const container = messagesRef.current;
    if (container) {
      container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
    }

    const panel = panelRef.current;
    if (panel) {
      panel.scrollTo({ top: panel.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isSending, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus({ preventScroll: true });
  }, [isOpen, isSending]);

  return (
    <div className="fixed bottom-4 left-3 right-3 z-50 flex flex-col items-end gap-3 sm:bottom-8 sm:left-auto sm:right-8">
      {isOpen && (
        <div
          ref={panelRef}
          className="w-full max-w-[640px] sm:w-[min(600px,calc(100vw-56px))] md:w-[620px] overflow-x-hidden overflow-y-auto rounded-[14px] border border-red-200 bg-white shadow-2xl shadow-red-200/70 backdrop-blur-lg max-h-[86vh] sm:max-h-[82vh]"
        >
          <div className="flex items-center justify-between gap-3 bg-red-600 px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-white/90 backdrop-blur shadow-sm text-red-600">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <p className="text-base font-semibold leading-tight">Digital Nomad Bot</p>
                <p className="text-[12px] leading-tight text-white/90">{copy.helperText}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-full p-2 text-white transition hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="space-y-4 px-4 py-4 sm:px-5">
            <div className="rounded-[12px] border border-red-200 bg-white px-5 py-4 text-[19px] font-semibold leading-relaxed text-red-700 shadow-md shadow-red-100">
              {copy.welcome}
            </div>

            <div className="flex flex-wrap gap-2">
              {copy.sampleQuestions.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => {
                    setIsOpen(true);
                    setInput("");
                    void sendMessage(sample);
                  }}
                  className="rounded-[14px] bg-red-600 px-4 py-3 text-lg font-semibold text-white shadow-lg shadow-red-200/50 transition hover:-translate-y-0.5 hover:shadow-red-300/70"
                  disabled={isSending}
                >
                  {sample}
                </button>
              ))}
            </div>

            <div
              ref={messagesRef}
              className="flex max-h-[60vh] sm:max-h-[56vh] md:max-h-[520px] flex-col gap-3 overflow-y-auto rounded-[14px] bg-white p-5 shadow-inner shadow-red-100"
            >
              {messages.map((message, index) => (
                <div
                  key={`${message.sender}-${index}-${message.text.slice(0, 10)}`}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[92%] rounded-[14px] px-6 py-4 text-[19px] leading-relaxed shadow-sm ${
                      message.sender === "user"
                        ? "bg-red-600 text-white"
                        : "bg-white text-red-700 border border-red-200"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
              {isSending && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-[18px] bg-white px-3 py-2 text-sm text-red-700 ring-1 ring-red-200">
                    <Loader2 className="h-5 w-5 animate-spin text-red-600" />
                    <span>Thinking...</span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-end gap-3">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                rows={3}
                placeholder={copy.placeholder}
                className="h-32 w-full resize-none rounded-[14px] border border-red-200 bg-white px-6 py-5 text-[19px] text-red-800 shadow-inner shadow-red-50 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200"
              />
              <button
                type="button"
                onClick={() => void sendMessage()}
                disabled={isSending || !input.trim()}
                className="flex h-16 w-16 items-center justify-center rounded-[12px] bg-red-600 text-white shadow-lg shadow-red-200 transition hover:-translate-y-0.5 disabled:opacity-50"
              >
                <Send className="h-7 w-7" />
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-xl shadow-red-200 transition hover:-translate-y-0.5"
      >
        <MessageCircle className="h-7 w-7 transition group-hover:scale-110" />
        <span className="sr-only">Toggle chat</span>
      </button>
    </div>
  );
};


export default function Home() {
  const router = useRouter();

  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [email, setEmail] = useState("");
  const [formStatus, setFormStatus] =
    useState<"idle" | "loading" | "success" | "error">("idle");
  const [formMessage, setFormMessage] = useState("");
  const [mapSvg, setMapSvg] = useState("");
  const popularDestinationsRef = useRef<HTMLDivElement | null>(null);

    // TEMPTATION CARDS – her zaman 2 kart görünür, oklarla 1'er 1'er kayar
  const [temptationIndex, setTemptationIndex] = useState(0);
  const MAX_TEMPTATION_INDEX = Math.max(temptationCards.length - 2, 0);


  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % sliderCards.length);
    }, 4000);
    return () => clearTimeout(timer);
  }, [activeSlide]);

  useEffect(() => {
    fetch("/turkey-detailed.svg")
      .then((res) => res.text())
      .then(setMapSvg)
      .catch(() => setMapSvg(""));
  }, []);

  useEffect(() => {
    if (!mapSvg) return;

    let observer: MutationObserver | null = null;
    const timeouts: number[] = [];

    const slugifyTurkish = (name: string) =>
      name
        .toLowerCase()
        .replace(/ğ/g, "g")
        .replace(/ü/g, "u")
        .replace(/ş/g, "s")
        .replace(/ı/g, "i")
        .replace(/ö/g, "o")
        .replace(/ç/g, "c")
        .replace(/[^a-z0-9]/g, "");

    const ensureLabels = () => {
      const container = document.getElementById("locations-map");
      const svgEl = container?.querySelector<SVGSVGElement>("svg#svg-turkiye-haritasi");
      if (!svgEl) return;

      const istanbulGroup = svgEl.querySelector<SVGGElement>("#istanbul");
      if (istanbulGroup) {
        istanbulGroup.setAttribute("data-iladi", "İstanbul");
        istanbulGroup.querySelectorAll("g[data-iladi]").forEach((child) => {
          child.removeAttribute("data-iladi");
        });
      }

      svgEl.querySelectorAll<SVGPathElement>("g[data-iladi] path").forEach((path) => {
        path.setAttribute("fill", "#de8787");
        path.setAttribute("stroke", "#0c1226");
        path.setAttribute("stroke-width", "0.25");
      });

      svgEl.querySelectorAll("text.city-label").forEach((t) => t.remove());

      const cities = Array.from(svgEl.querySelectorAll<SVGGElement>("g[data-iladi]"));
      cities.forEach((city) => {
        const name = city.getAttribute("data-iladi");
        if (!name) return;
        const slug = slugifyTurkish(name);
        if (slug) {
          city.style.cursor = "pointer";
          city.onclick = () =>
            window.open(`https://${slug}.goturkiye.com/homepage`, "_blank", "noopener");
        }

        let minX = Infinity;
        let minY = Infinity;
        let maxX = -Infinity;
        let maxY = -Infinity;

        city.querySelectorAll<SVGPathElement>("path").forEach((path) => {
          const { x, y, width, height } = path.getBBox();
          minX = Math.min(minX, x);
          minY = Math.min(minY, y);
          maxX = Math.max(maxX, x + width);
          maxY = Math.max(maxY, y + height);
        });

        if (!isFinite(minX) || !isFinite(minY) || !isFinite(maxX) || !isFinite(maxY)) return;

        const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
        label.setAttribute("x", ((minX + maxX) / 2).toString());
        const centerY = (minY + maxY) / 2;
        // Antalya etiketi hafif yukarı alınsın ki il sınırının içinde dursun
        label.setAttribute("y", (name === "Antalya" ? centerY - 10 : centerY).toString());
        label.setAttribute("text-anchor", "middle");
        label.setAttribute("dominant-baseline", "central");
        label.setAttribute(
          "style",
          [
            "font-family: 'Inter', system-ui, -apple-system, sans-serif",
            "font-size: 11px",
            "font-weight: 600",
            "fill: #ffffff",
            "stroke: #0c1226",
            "stroke-width: 0.4",
            "paint-order: stroke fill",
            "pointer-events: none",
            "opacity: 0.95",
          ].join("; ")
        );
        label.classList.add("city-label");
        label.textContent = name;
        city.appendChild(label);
      });
    };

    const raf = requestAnimationFrame(() => {
      ensureLabels();
      const container = document.getElementById("locations-map");
      if (container) {
        observer = new MutationObserver(() => requestAnimationFrame(ensureLabels));
        observer.observe(container, { childList: true, subtree: true });
      }
      [150, 400, 800, 1500].forEach((ms) => {
        const t = window.setTimeout(ensureLabels, ms);
        timeouts.push(t);
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      timeouts.forEach((t) => window.clearTimeout(t));
    };
  }, [mapSvg]);

  const handleTemptationPrev = () => {
  setTemptationIndex((prev) =>
    prev === 0 ? MAX_TEMPTATION_INDEX : prev - 1
  );
};

const handleTemptationNext = () => {
  setTemptationIndex((prev) =>
    prev === MAX_TEMPTATION_INDEX ? 0 : prev + 1
  );
};

const scrollPopularDestinations = (direction: "prev" | "next") => {
  const rail = popularDestinationsRef.current;
  if (!rail) return;

  rail.scrollBy({
    left: (direction === "next" ? 1 : -1) * Math.min(rail.clientWidth * 0.9, 840),
    behavior: "smooth",
  });
};


  const handleNavClick = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubscribe = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email) {
      setFormMessage("Add your email to stay updated.");
      setFormStatus("error");
      return;
    }

    try {
      if (!db) {
        throw new Error(
          "Firestore config missing. Add keys to .env and try again."
        );
      }
      setFormStatus("loading");
      await addDoc(collection(db, "nomad_subscribers"), {
        email,
        createdAt: serverTimestamp(),
        source: "digital-nomad-tr",
      });
      setEmail("");
      setFormMessage("Great! Updates are on the way.");
      setFormStatus("success");
    } catch (error: unknown) {
      const reason =
        error instanceof Error ? error.message : "Could not save, please try again.";
      setFormMessage(reason);
      setFormStatus("error");
    }
  };

  return (
    <div className="min-h-screen text-slate-900">
      {/* HEADER */}
<header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
  <div className="mx-auto flex w-full max-w-full items-center justify-between px-6 py-3 sm:px-8 lg:px-12">

    {/* Logo + brand */}
    <button
      onClick={() => handleNavClick("hero")}
      className="flex items-center gap-3"
    >
      
      <div className="leading-tight text-left">
        <p className="text-base font-semibold text-black md:text-lg">
          DIGITAL NOMADS
        </p>
        <p className="text-base font-semibold text-red-700 md:text-lg">
          TÜRKİYE
        </p>
      </div>
    </button>

    {/* DESKTOP NAV */}
    <nav className="hidden items-center gap-2 xl:flex xl:gap-4">
      {/* Digital Nomad in Türkiye */}
      

      {/* WHY TÜRKİYE DROPDOWN */}
<div className="relative group flex items-center">
  
  {/* Ana başlık – tıklayınca WHY bölümüne kayar */}
	  <button
	    onClick={() => handleNavClick("why")}
	    className="relative inline-flex items-center rounded-full px-5 py-3
	      text-xl xl:text-[25px]
	      font-semibold text-slate-700 hover:text-[#E30A17] transition-colors
      after:absolute after:left-5 after:right-5 after:-bottom-1.5 after:h-[3px] after:rounded-full
      after:bg-gradient-to-r after:from-[#e30A17] after:via-white after:to-[#0c2340]
      after:opacity-0 hover:after:opacity-100 after:scale-x-50 hover:after:scale-x-100
      after:origin-center after:transition"
  >
    Why Türkiye ?
  </button>

  {/* Ok ikonu – dropdown için */}
  <button
    type="button"
    className="p-3 text-slate-600 hover:text-[#E30A17] transition-colors"
  >
    <ChevronDown className="h-5 w-5" />
  </button>

  {/* DROPDOWN MENÜ */}
  <div className="pointer-events-none absolute left-1/2 top-full z-30 hidden 
      w-80 -translate-x-1/2 pt-4 group-hover:pointer-events-auto group-hover:block">
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white/95 
        shadow-2xl shadow-slate-300/40 backdrop-blur-md">
      <div className="h-1 w-full bg-gradient-to-r from-[#e30a17] via-white to-[#0c2340]" />

      <ul className="py-3 text-lg text-slate-700 space-y-1">
        
        <li>
          <button
            onClick={() => router.push("/life-in-turkiye")}
            className="flex w-full items-center px-5 py-3 text-left 
              text-lg lg:text-xl xl:text-[22px] font-medium
              hover:bg-slate-100 hover:text-[#E30A17] rounded-lg"
          >
            Life in Türkiye
          </button>
        </li>

        <li>
          <button
            onClick={() => router.push("/culture-in-turkiye")}
            className="flex w-full items-center px-5 py-3 text-left
              text-lg lg:text-xl xl:text-[22px] font-medium
              hover:bg-slate-100 hover:text-[#E30A17] rounded-lg"
          >
            Culture in Türkiye
          </button>
        </li>

        <li>
          <button
            onClick={() => router.push("/remote-work-in-turkiye")}
            className="flex w-full items-center px-5 py-3 text-left
              text-lg lg:text-xl xl:text-[22px] font-medium
              hover:bg-slate-100 hover:text-[#E30A17] rounded-lg"
          >
            Remote work in Türkiye
          </button>
        </li>

        <li>
          <button
            onClick={() => router.push("/cost-of-living-in-turkiye")}
            className="flex w-full items-center px-5 py-3 text-left
              text-lg lg:text-xl xl:text-[22px] font-medium
              hover:bg-slate-100 hover:text-[#E30A17] rounded-lg"
          >
            Cost of living in Türkiye
          </button>
        </li>

        <li>
          <button
            onClick={() => router.push("/advantages-of-turkiye")}
            className="flex w-full items-center px-5 py-3 text-left
              text-lg lg:text-xl xl:text-[22px] font-medium
              hover:bg-slate-100 hover:text-[#E30A17] rounded-lg"
          >
            Advantages of Türkiye
          </button>
        </li>

      </ul>
    </div>
  </div>
</div>


      {/* LOCATIONS */}
      <button
	        onClick={() => handleNavClick("locations")}
	        className="relative inline-flex items-center rounded-full px-4 py-2
	text-xl xl:text-[25px]
	font-medium text-slate-700 hover:text-[#E30A17] transition-colors
after:absolute after:left-4 after:right-4 after:-bottom-1.5 after:h-[3px] after:rounded-full
after:bg-gradient-to-r after:from-[#e30a17] after:via-white after:to-[#0c2340]
after:opacity-0 hover:after:opacity-100 after:scale-x-50 hover:after:scale-x-100
after:origin-center after:transition"

      >
        Cities
      </button>

      {/* POPULAR DESTINATIONS */}
      <button
	        onClick={() => handleNavClick("popular-destinations")}
	        className="relative inline-flex items-center rounded-full px-4 py-2
	text-xl xl:text-[25px]
	font-medium text-slate-700 hover:text-[#E30A17] transition-colors
after:absolute after:left-4 after:right-4 after:-bottom-1.5 after:h-[3px] after:rounded-full
after:bg-gradient-to-r after:from-[#e30a17] after:via-white after:to-[#0c2340]
after:opacity-0 hover:after:opacity-100 after:scale-x-50 hover:after:scale-x-100
after:origin-center after:transition whitespace-nowrap"

      >
        Popular Destinations
      </button>

      {/* FAQ */}
      <button
	        onClick={() => handleNavClick("faq")}
	        className="relative inline-flex items-center rounded-full px-4 py-2
	text-xl xl:text-[25px]
	font-medium text-slate-700 hover:text-[#E30A17] transition-colors
after:absolute after:left-4 after:right-4 after:-bottom-1.5 after:h-[3px] after:rounded-full
after:bg-gradient-to-r after:from-[#e30a17] after:via-white after:to-[#0c2340]
after:opacity-0 hover:after:opacity-100 after:scale-x-50 hover:after:scale-x-100
after:origin-center after:transition"

      >
        FAQ
      </button>

      {/* CONTACT */}
      <button
	        onClick={() => handleNavClick("contact")}
	        className="relative inline-flex items-center rounded-full px-4 py-2
	text-xl xl:text-[25px]
	font-medium text-slate-700 hover:text-[#E30A17] transition-colors
after:absolute after:left-4 after:right-4 after:-bottom-1.5 after:h-[3px] after:rounded-full
after:bg-gradient-to-r after:from-[#e30a17] after:via-white after:to-[#0c2340]
after:opacity-0 hover:after:opacity-100 after:scale-x-50 hover:after:scale-x-100
after:origin-center after:transition"

      >
        Contact Us
      </button>
    </nav>

    {/* Sağ taraf: Apply + hamburger */}
    <div className="flex items-center gap-2">
      <a
        href={applicationRequirementsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="
          rounded-full bg-[#ed0909] px-4 py-2 
          text-xs sm:text-sm md:text-base
          font-semibold 
          !text-white 
          shadow-lg shadow-blue-300/60 
          transition hover:-translate-y-0.5 hover:shadow-blue-400/80
        "
      >
        Apply now
      </a>
      <button
        type="button"
        onClick={() => setIsMobileNavOpen((prev) => !prev)}
        className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/80 p-2 text-slate-700 shadow-sm xl:hidden"
      >
        {isMobileNavOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <Menu className="h-6 w-6" />
        )}
      </button>
    </div>
  </div>

  {/* MOBİL MENÜ */}
  {isMobileNavOpen && (
    <div className="xl:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md shadow-lg">
      <nav className="mx-auto max-w-6xl space-y-1 px-4 py-3 text-slate-800">
        <button
          onClick={() => {
            handleNavClick("hero");
            setIsMobileNavOpen(false);
          }}
          className="block w-full rounded-xl px-3 py-2.5 text-left text-lg font-semibold hover:bg-slate-100 hover:text-[#E30A17]"
        >
          Digital Nomad in Türkiye
        </button>

        <div className="mt-2 rounded-xl bg-slate-50 px-3 py-2.5">
          <p className="mb-1 text-sm font-semibold text-slate-600">
            Why Türkiye ?
          </p>

          <button
            onClick={() => {
              router.push("/life-in-turkiye");
              setIsMobileNavOpen(false);
            }}
            className="block w-full rounded-lg px-2 py-1.5 text-left text-base sm:text-lg text-slate-700 hover:bg-slate-100 hover:text-[#E30A17]"
          >
            Digital Nomad Life in Türkiye
          </button>
          <button
            onClick={() => {
              router.push("/culture-in-turkiye");
              setIsMobileNavOpen(false);
            }}
            className="block w-full rounded-lg px-2 py-1.5 text-left text-base sm:text-lg text-slate-700 hover:bg-slate-100 hover:text-[#E30A17]"
          >
            Culture in Türkiye
          </button>
          <button
            onClick={() => {
              router.push("/remote-work-in-turkiye");
              setIsMobileNavOpen(false);
            }}
            className="block w-full rounded-lg px-2 py-1.5 text-left text-base sm:text-lg text-slate-700 hover:bg-slate-100 hover:text-[#E30A17]"
          >
            Remote work in Türkiye
          </button>
          <button
            onClick={() => {
              router.push("/cost-of-living-in-turkiye");
              setIsMobileNavOpen(false);
            }}
            className="block w-full rounded-lg px-2 py-1.5 text-left text-base sm:text-lg text-slate-700 hover:bg-slate-100 hover:text-[#E30A17]"
          >
            Cost of living in Türkiye
          </button>
          <button
            onClick={() => {
              router.push("/advantages-of-turkiye");
              setIsMobileNavOpen(false);
            }}
            className="block w-full rounded-lg px-2 py-1.5 text-left text-base sm:text-lg text-slate-700 hover:bg-slate-100 hover:text-[#E30A17]"
          >
            Advantages of Türkiye
          </button>
        </div>

        <button
          onClick={() => {
            handleNavClick("locations");
            setIsMobileNavOpen(false);
          }}
          className="block w-full rounded-xl px-3 py-2.5 text-left text-base sm:text-lg hover:bg-slate-100 hover:text-[#E30A17]"
        >
          Cities
        </button>

        <button
          onClick={() => {
            handleNavClick("popular-destinations");
            setIsMobileNavOpen(false);
          }}
          className="block w-full rounded-xl px-3 py-2.5 text-left text-base sm:text-lg hover:bg-slate-100 hover:text-[#E30A17]"
        >
          Popular Destinations
        </button>

        <button
          onClick={() => {
            handleNavClick("faq");
            setIsMobileNavOpen(false);
          }}
          className="block w-full rounded-xl px-3 py-2.5 text-left text-base sm:text-lg hover:bg-slate-100 hover:text-[#E30A17]"
        >
          FAQ
        </button>

        <button
          onClick={() => {
            handleNavClick("contact");
            setIsMobileNavOpen(false);
          }}
          className="block w-full rounded-xl px-3 py-2.5 text-left text-base sm:text-lg hover:bg-slate-100 hover:text-[#E30A17]"
        >
          Contact Us
        </button>
      </nav>
    </div>
  )}
</header>


      <main className="mx-auto flex w-full max-w-none flex-col gap-24 px-0 pb-24 pt-0 md:gap-32 md:pb-28">
        <div className="flex flex-col gap-0">
          {/* HERO: TEK GÖRSEL + SLOGAN — Seçenek 2 */}
      <section
        id="hero"
        className="relative mb-0 w-screen -mx-[calc((100vw-100%)/2)] overflow-hidden shadow-2xl shadow-slate-200/60 ring-1 ring-slate-100"
      >
        {/* Arka plan: fotoğraf + sadece alttan hafif karartma */}
        <div className="absolute inset-0">
          <Image
            src={heroTopImage}
            alt="Digital nomads working from a shared workspace"
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
          {/* Alt kısma doğru hafif koyulaşan gradient (yazılar için) */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/70" />
        </div>

        {/* İçerik */}
        <div className="relative z-10 mx-auto flex min-h-[60vh] w-full items-center justify-center px-4 py-10 sm:min-h-[70vh] sm:px-6 sm:py-12 md:min-h-[80vh] md:px-10 md:py-16">
          <div className="flex w-full max-w-5xl flex-col items-center gap-4 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={`${inter.className} pb-1 text-center font-bold leading-[1.15] tracking-[0.015em] drop-shadow-[0_10px_30px_rgba(0,0,0,0.55)]`}
            >
              <span className="mx-auto block max-w-[26ch] text-3xl text-white sm:text-5xl md:text-6xl lg:max-w-[28ch] lg:text-6xl xl:max-w-[30ch] xl:text-7xl">
                Be a Digital Nomad in{" "}
                <TurkiyeWord className="relative top-2" />
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: "easeOut", delay: 0.15 }}
              className={`${satisfy.className} mt-10 text-center font-normal`}
            >
              <span className="inline-block bg-gradient-to-r from-[#ffe9b8] via-[#ffffff] to-[#b7f8ff] bg-clip-text pb-3 text-2xl leading-[1.0] text-transparent drop-shadow-[0_10px_24px_rgba(0,0,0,0.35)] sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
                <span className="block">
                  Where your laptop meets the unique
                </span>
                <span className="mt-2 block">magical landscapes</span>
              </span>
            </motion.h2>

            <motion.a
              href={applicationRequirementsUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.35 }}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#ed0909] px-6 py-3 text-sm font-semibold !text-white shadow-lg shadow-blue-300/60 transition hover:-translate-y-0.5 hover:shadow-blue-400/80 sm:px-8 sm:py-4 sm:text-base md:text-lg"
            >
              Apply now
            </motion.a>
          </div>
        </div>
      </section>

      {/* TEMPTATION CARDS – Kız Kulesi arka planlı bölüm */}
      <section
        id="why"
        className="
          relative mt-0 overflow-hidden 
          min-h-[600px] sm:min-h-[680px] md:min-h-[820px] lg:min-h-[900px] xl:min-h-[1080px] 2xl:min-h-[1300px]
          px-4 pt-20 sm:pt-24 md:px-10 lg:px-20 lg:pt-28
          rounded-none
        "
      >
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-none">
          <Image
            src="/kolaj/ibrahim-uzun-eGocydssne4-unsplash.jpg"
            alt="Maiden's Tower and Bosphorus view"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/70" />
        </div>

        {/* Başlık + Alt başlık */}
        <div className="relative z-20 mx-auto mt-4 flex max-w-7xl flex-col items-center gap-6 text-center">
          <h1
            className="
              font-semibold tracking-tight 
              text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[90px]
            "
          >
            <span className="text-white">Why You Should Choose </span>
            <span className="bg-gradient-to-b from-red-500 via-red-300 to-white bg-clip-text text-transparent">
              Türkiye
            </span>
            
          </h1>

          <p
            className="
              text-white/90 font-medium drop-shadow-md text-center whitespace-nowrap
              text-sm sm:text-base md:text-lg lg:text-2xl xl:text-[28px] 2xl:text-[32px]
            "
          >
            From lifestyle and culture to work opportunities and cost of living...
          </p>
        </div>

        {/* Kartlar */}
        <div className="relative z-10 mx-auto mt-10 max-w-7xl">
          <div className="relative w-full overflow-hidden">
            {/* Sol Ok */}
            <button
              type="button"
              onClick={handleTemptationPrev}
              className="
                group absolute left-0 top-1/2 z-20 flex h-14 w-14 -translate-y-1/2 
                items-center justify-center rounded-full border border-white/60 
                bg-white/80 text-slate-700 shadow-xl backdrop-blur 
                hover:bg-white hover:scale-110 transition
              "
            >
              <ChevronLeft className="h-7 w-7" />
            </button>

            {/* Slider */}
            <div
              className="flex flex-nowrap transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${temptationIndex * 50}%)` }}
            >
              {temptationCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => router.push(card.href)}
                className="basis-1/2 flex-shrink-0 px-4 sm:px-6"
              >
                <div
                  className="
                      relative h-64 sm:h-80 md:h-[420px] lg:h-[500px] xl:h-[550px] 2xl:h-[650px]
                      group overflow-hidden rounded-[36px] bg-white/60 shadow-2xl ring-1 ring-white/30 backdrop-blur-sm
                    "
                  >
                    {/* FRONT - Foto + Başlık */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-8 text-center transition-all duration-500 group-hover:opacity-0">
                      <card.icon className="h-14 w-14 rounded-full bg-white/90 p-3 text-sky-700 shadow-lg" />

                      <span className="rounded-full bg-white/70 px-5 py-2 text-sm font-semibold text-sky-700 sm:text-base md:text-lg">
                        {card.frontTag}
                      </span>

                      <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl md:text-3xl lg:text-4xl">
                        {card.title}
                      </h3>
                    </div>

                    {/* BACK - Açıklama */}
                    <div
                      className="
                        absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90 px-8 py-10
                        text-center text-base text-sky-50 opacity-0 transition-all duration-500
                        group-hover:opacity-100 sm:text-lg md:text-xl lg:text-2xl xl:text-3xl
                      "
                    >
                      <p className="leading-relaxed">{card.backText}</p>
                      <span className="mt-5 text-base text-sky-200 sm:text-lg md:text-xl">
                        Open detail page ↗
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Sağ Ok */}
            <button
              type="button"
              onClick={handleTemptationNext}
              className="
                group absolute right-0 top-1/2 z-20 flex h-14 w-14 -translate-y-1/2 
                items-center justify-center rounded-full border border-white/60 
                bg-white/80 text-slate-700 shadow-xl backdrop-blur 
                hover:bg-white hover:scale-110 transition
              "
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </div>

          {/* Indicator */}
          <div className="mt-6 flex justify-center gap-3">
            {Array.from({ length: MAX_TEMPTATION_INDEX + 1 }).map((_, idx) => (
              <span
                key={idx}
                className={`
                  h-2 w-8 rounded-full transition-all 
                  ${idx === temptationIndex ? "bg-sky-400 shadow-lg" : "bg-white/50"}
                `}
              />
            ))}
          </div>
        </div>
      </section>

{/* POPULAR DESTINATIONS */}
<section
  id="popular-destinations"
  className="
    relative w-screen -mx-[calc((100vw-100%)/2)]
    overflow-hidden bg-[#f7f3ea] px-4 pb-16 pt-0 sm:px-6 md:px-10 lg:px-16
  "
>
  <div className="mx-auto max-w-7xl">
    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <div className="flex-1">
        <h2 className="text-center text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl lg:text-[36px]">
          <span className="mx-auto block max-w-[26ch] text-4xl text-slate-900 sm:text-5xl md:text-6xl lg:max-w-[28ch] lg:text-7xl xl:max-w-[30ch] xl:text-8xl leading-normal">
            Discover & Work From{" "}
            <span className="inline-block leading-[1.15] bg-gradient-to-b from-[#ff0000] via-[#ff4d4d] to-[#e30a17] bg-clip-text text-transparent">
              Popular Destinations
            </span>
          </span>
        </h2>
      </div>
    </div>

    <div className="mt-5 flex justify-center gap-3 sm:hidden">
      <button
        type="button"
        onClick={() => scrollPopularDestinations("prev")}
        className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800 shadow-lg transition hover:border-[#e30a17] hover:text-[#e30a17]"
        aria-label="Previous destination"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        type="button"
        onClick={() => scrollPopularDestinations("next")}
        className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800 shadow-lg transition hover:border-[#e30a17] hover:text-[#e30a17]"
        aria-label="Next destination"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>

    <div className="relative mt-5 sm:mt-8">
      <button
        type="button"
        onClick={() => scrollPopularDestinations("prev")}
        className="absolute left-0 top-1/2 z-20 hidden h-12 w-12 -translate-x-[calc(100%+8px)] -translate-y-1/2 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800 shadow-lg transition hover:border-[#e30a17] hover:text-[#e30a17] sm:flex lg:-translate-x-[calc(100%+14px)]"
        aria-label="Previous destination"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <div
        ref={popularDestinationsRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {popularDestinations.map((destination) => (
          <article
            key={destination.city}
            className="flex w-[min(88vw,440px)] flex-none snap-start flex-col overflow-hidden rounded-lg bg-white shadow-xl shadow-slate-200/80 ring-1 ring-slate-200 sm:w-[460px] lg:w-[500px]"
          >
          <div className="relative h-56 overflow-hidden sm:h-64">
            <Image
              src={destination.image}
              alt={`${destination.city} destination`}
              fill
              sizes="(min-width: 1024px) 500px, 88vw"
              className="object-cover transition duration-500 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-white/80">
                {destination.title}
              </p>
              <h3 className="mt-1 text-3xl font-semibold !text-white/80 sm:text-4xl">
                {destination.city}
              </h3>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
            <p className="text-base leading-relaxed text-slate-700">
              {destination.intro}
            </p>

            <div className="grid gap-4 text-sm leading-relaxed text-slate-700 sm:grid-cols-2">
              <div>
                <p className="font-semibold text-slate-950">Where to stay</p>
                <p className="mt-1">{destination.stay}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-950">What to eat</p>
                <p className="mt-1">{destination.eat}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-950">What to do</p>
                <p className="mt-1">{destination.doText}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-950">Climate</p>
                <p className="mt-1">{destination.climate}</p>
              </div>
            </div>

            <a
              href={destination.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex w-fit items-center gap-2 rounded-lg bg-[#e30a17] px-4 py-3 text-sm font-semibold !text-white shadow-lg shadow-red-200 transition hover:-translate-y-0.5 hover:bg-[#bf0813]"
            >
              Get More
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          </article>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scrollPopularDestinations("next")}
        className="absolute right-0 top-1/2 z-20 hidden h-12 w-12 translate-x-[calc(100%+8px)] -translate-y-1/2 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800 shadow-lg transition hover:border-[#e30a17] hover:text-[#e30a17] sm:flex lg:translate-x-[calc(100%+14px)]"
        aria-label="Next destination"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  </div>
</section>
        </div>

{/* DISCOVER SECTION */}
<section
  id="discover"
  className="
    relative -mt-[140px] w-screen -mx-[calc((100vw-100%)/2)]
    overflow-hidden rounded-none px-4 pt-12 pb-12 sm:pb-16 md:pb-20
    shadow-xl shadow-slate-900/30 ring-1 ring-white/10

    min-h-[820px]
    sm:min-h-[880px]
    md:min-h-[940px]
    lg:min-h-[1000px]
    xl:min-h-[1080px]
    2xl:min-h-[1160px]
  "
>
  {/* Arka plan görseli – filtre yok, gerçek görüntü */}
  <div className="pointer-events-none absolute inset-0 z-0">
    <Image
      src="/kolaj/igor-sporynin-yFtom86mAOc-unsplash.jpg"
      alt="Modern skyline and sea view in Türkiye"
      fill
      sizes="100vw"
      className="object-cover"
      priority
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/70" />
  </div>

  {/* İçerik – ortalanmış */}
  <div
    className="
      relative z-10 mx-auto flex max-w-6xl flex-col items-center
      justify-center gap-8 text-center
      min-h-[640px]
      sm:min-h-[700px]
      md:min-h-[720px]
      lg:min-h-[740px]
      xl:min-h-[760px]
      2xl:min-h-[780px]
    "
  >
    <div className="max-w-3xl w-full flex justify-center">
      <h2 className="text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-[52px] lg:leading-tight text-center">
        <span className="mx-auto block whitespace-nowrap text-4xl text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
          Explore More in <TurkiyeWord className="relative top-1" />
        </span>
      </h2>
    </div>

    <div className="mt-2 grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {benefits.map((benefit) => (
        <div
          key={benefit.title}
          className="flex flex-col gap-5 rounded-3xl bg-white/90 p-10 shadow-2xl shadow-slate-900/30 ring-1 ring-white/30 backdrop-blur-sm"
        >
          <benefit.icon className="h-16 w-16 rounded-2xl bg-[#f0f7ff] p-4 text-[#1239d0]" />
          <div className="space-y-3 text-center">
            <h3 className="text-3xl font-semibold">{benefit.title}</h3>
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed">{benefit.body}</p>
          </div>
        </div>
      ))}
    </div>

    <div className="mt-8 w-full max-w-full text-left">
      <section className="relative overflow-hidden rounded-[28px] border border-cyan-200/20 bg-white/[0.09] shadow-[0_28px_90px_rgba(0,0,0,0.36)] backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_0%,rgba(94,215,255,0.28),transparent_30%),radial-gradient(circle_at_92%_12%,rgba(227,10,23,0.22),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.18),rgba(255,255,255,0.04))]" />
        <div className="relative grid gap-7 p-5 sm:p-6 lg:grid-cols-[0.95fr_1.55fr] lg:p-8">
          <div className="flex flex-col justify-between gap-6">
            <div>
              <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-tight !text-white md:text-4xl text-left">
                Tourist SIM options that keep your workday online
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-100/85 md:text-lg text-left">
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
                className="relative flex min-h-[260px] flex-col gap-5 border-b border-white/10 p-5 last:border-b-0 lg:border-b-0 text-left"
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
    </div>
  </div>
</section>

{/* LOCATIONS */}
<section
  id="locations"
  className="
    relative w-screen -mx-[calc((100vw-100%)/2)]
    overflow-hidden
    -mt-[140px]

    bg-[url('/kolaj/engin-akyurt-4A7dZHjdlUU-unsplash.jpg')]
    bg-cover bg-center bg-no-repeat

    min-h-[600px]
    sm:min-h-[650px]
    md:min-h-[700px]
    lg:min-h-[760px]
    xl:min-h-[820px]
  "
>
  {/* TÜM ELEMANLARI YUKARI ÇEKEN KAPSAYICI */}
  <div
    className="
      relative z-10 flex h-full flex-col items-center text-center
      px-4 md:px-6 lg:px-8

      -mt-6         /* mobilde hafif yukarı */
      sm:-mt-8      /* tablet */
      md:-mt-10     /* desktop */
    "
  >

    {/* BAŞLIK */}
    <div
      className="
        mt-[120px]
        sm:mt-[130px]
        md:mt-[140px]
        lg:mt-[150px]
      "
    >
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl lg:text-[36px] lg:leading-tight">
        <span className="mx-auto block max-w-[26ch] text-4xl text-white sm:text-5xl md:text-6xl lg:max-w-[28ch] lg:text-7xl xl:max-w-[30ch] xl:text-8xl">
          Explore Cities Across <TurkiyeWord className="relative top-1" />
        </span>
      </h2>

      <p className="mt-3 max-w-3xl mx-auto text-base text-white/90 sm:text-lg md:text-xl">
        
      </p>
    </div>

    {/* HARİTA */}
    <div className="mt-8 w-full flex justify-center">
      <div
        id="locations-map"
        className="
          relative w-full

          max-w-[900px]
          sm:max-w-[1000px]
          md:max-w-[1100px]
          lg:max-w-[1200px]
          xl:max-w-[1300px]

          aspect-[21/9]
        "
      >
        {mapSvg ? (
          <div
            className="absolute inset-0 [&>svg]:h-full [&>svg]:w-full [&>svg]:block"
            dangerouslySetInnerHTML={{ __html: mapSvg }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-white/70">
            Loading map...
          </div>
        )}
      </div>
    </div>
  </div>
</section>





        {/* GALLERY / EMAIL */}
        <section id="gallery" className="space-y-8 px-4 md:px-6 lg:px-20 -mt-8 md:-mt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl lg:text-[36px] text-center">
                <span className="mx-auto block max-w-[26ch] text-4xl text-slate-900 sm:text-5xl md:text-6xl lg:max-w-[28ch] lg:text-7xl xl:max-w-[30ch] xl:text-8xl leading-normal">
                  Working From{" "}
                  <span className="inline-block leading-[1.15]">
                    <TurkiyeWord className="relative top-0.5" />
                  </span>{" "}
                  Be Like…
                </span>
              </h2>

              <p className="mt-2 max-w-4xl text-base text-slate-700 md:text-lg">
                
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#e30a17] ring-1 ring-[#e30a17] shadow-sm shadow-[#e30a17]/20">
              <Camera className="h-4 w-4 text-[#e30a17]" />
              #GoTürkiye
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {galleryShots.map((shot, index) => (
              <div
                key={`${shot.src}-${index}`}
                className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-slate-100"
              >
                <Image
                  src={shot.src}
                  alt={shot.label}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <p className="text-sm font-semibold text-white">
                    {shot.label}
                  </p>
                  <p className="text-xs text-white/80">{shot.tag}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-6 rounded-[28px] bg-white p-5 shadow-xl shadow-slate-200/60 ring-1 ring-slate-100 md:grid-cols-[1.1fr_0.9fr] md:items-center md:p-6 lg:p-8">
            <div className="space-y-3">
              <h3 className="text-xl font-semibold sm:text-2xl">
                New locations, cowork openings, events
              </h3>
              <p className="fluid-lead text-slate-700">
                 Only important updates, zero noise.
              </p>
              
            </div>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col gap-3 md:flex-row md:items-center"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="h-11 flex-1 rounded-full border border-slate-200 px-4 text-sm shadow-inner shadow-slate-100 outline-none focus:border-[#0fb8b3] focus:ring-2 focus:ring-[#0fb8b3]/40 sm:h-12"
              />
              <button
                type="submit"
                className="h-11 rounded-full bg-[#1239d0] px-5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 disabled:opacity-60 sm:h-12 sm:px-6"
                disabled={formStatus === "loading"}
              >
                {formStatus === "loading" ? "Saving..." : "Join the list"}
              </button>
            </form>
            {formMessage && (
              <p
                className={`text-sm ${
                  formStatus === "success"
                    ? "text-emerald-700"
                    : "text-rose-600"
                }`}
              >
                {formMessage}
              </p>
            )}
          </div>
        </section>

        <section className="px-4 md:px-6 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-center text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl lg:text-[36px]">
              <span className="mx-auto block max-w-[26ch] text-4xl text-slate-900 sm:text-5xl md:text-6xl lg:max-w-[28ch] lg:text-7xl xl:max-w-[30ch] xl:text-8xl leading-normal">
                Best Global Nomad{" "}
                <span className="inline-block leading-[1.15] bg-gradient-to-b from-[#ff0000] via-[#ff4d4d] to-[#e30a17] bg-clip-text text-transparent">
                  Groups
                </span>
              </span>
            </h2>

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {nomadGroups.map((group) => (
                <article
                  key={group.title}
                  className="group relative isolate flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70 transition hover:-translate-y-1 hover:border-[#e30a17]/40"
                >
                  <div
                    className={`pointer-events-none absolute z-0 ${group.logoFrameClassName}`}
                    aria-hidden="true"
                  >
                    <Image
                      src={group.logo}
                      alt=""
                      fill
                      sizes="260px"
                      unoptimized
                      aria-hidden="true"
                      className="object-contain opacity-[0.12] grayscale saturate-0 contrast-125 transition duration-500 ease-out group-hover:scale-105 group-hover:opacity-[0.18]"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-br from-white via-white/85 to-white/50" />
                  <div className="relative z-10 flex flex-col">
                    <p className="text-sm font-semibold tracking-[0.12em] text-[#e30a17]">
                      {group.tag}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-slate-950">
                      {group.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-700">
                      {group.body}
                    </p>
                    <a
                      href={group.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-[#e30a17] px-4 py-3 text-sm font-semibold !text-white shadow-lg shadow-red-200 transition hover:-translate-y-0.5 hover:bg-[#bf0813]"
                    >
                      Visit Group
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="mt-8 border-t border-black/5 bg-white/80 px-4 py-8 backdrop-blur md:px-10 md:py-10 lg:px-20 lg:py-12">
        <div className="mx-auto flex w-full max-w-none flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold text-[#d70909] md:text-xl lg:text-2xl">
              Digital Nomad Türkiye
            </p>
            <p className="text-sm text-slate-600 md:text-base lg:text-lg">
              Official Web Page
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-sm font-semibold text-slate-700 md:gap-3 md:text-base lg:text-lg">
            {navItems.map((item) => (
              <button
                key={`footer-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className="rounded-full border border-slate-200 px-4 py-2.5 transition hover:border-[#0fb8b3] hover:text-[#0fb8b3]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
      <ChatWidget />
    </div>
  );
}
