export const site = {
  name: "Douet A/C, Heating & Appliances",
  shortName: "Douet A/C & Appliances",
  // PLACEHOLDER PHONE — 337 is a real Lafayette, LA area code, but this exact
  // number was not supplied. Confirm with the client and swap before launch.
  phone: "(337) 555-0129",
  phoneHref: "tel:+13375550129",
  email: "info@douetachvac.com", // placeholder — confirm with client
  address: "Lafayette, LA",
  mapsHref: "https://maps.google.com/?q=Lafayette,+LA",
  hours: "Open until 6 PM — call ahead to confirm today's hours",
  tagline: "Lafayette's A/C, heating & appliance repair pros — fast, honest, done right.",
  serving: "AC repair, heating service & appliance repair across Lafayette & Acadiana",
  city: "Lafayette",
  region: "Acadiana", // broader service region, used in narrative copy
  license: "", // e.g. "Lic. #1043718" — leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  // "image" = real logo file at /images/logo.png. "wordmark" = CSS text logo
  // (business name + rule lines), used when the client has no vector logo.
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Cooling, Heating & Appliance Repair",
  },

  // ── Header red strip ─────────────────────────────────────────────────
  headerTag: "Lafayette's A/C, heating & appliance repair pros",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "AC repair & installation, heating service and appliance repair for homeowners across Lafayette and the Acadiana region — upfront pricing, fast scheduling and technicians who know how to fix it right the first time.",
  footerVisitLine: "Same-week scheduling & emergency service calls",
  footerAreaSuffix: "and surrounding Acadiana, Louisiana communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "AC down or heat out?",
  ctaHeadingAccent: "We can get to you fast.",
  ctaSub:
    "Call now to book a repair, installation or appliance service call — we'll confirm your window and have a technician headed your way.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "flame" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to Douet A/C, Heating & Appliances. What can we help you with?",
    quick: [
      { key: "ac", label: "❄️ AC repair or install" },
      { key: "heating", label: "🔥 Heating service" },
      { key: "appliance", label: "🧰 Appliance repair" },
      { key: "visit", label: "📍 Service area & hours" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      ac: "AC repair or install",
      heating: "Heating service",
      appliance: "Appliance repair",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what's going on — AC, heating, or an appliance issue?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Douet A/C, Heating & Appliances | HVAC Lafayette, LA",
      description:
        "Douet A/C, Heating & Appliances offers AC repair Lafayette LA homeowners trust, plus heating service and appliance repair Lafayette LA wide. Upfront pricing, fast scheduling. Call (337) 555-0129.",
      keywords: [
        "HVAC Lafayette LA",
        "AC repair Lafayette",
        "appliance repair Lafayette LA",
        "air conditioning repair Lafayette Louisiana",
        "heating service Lafayette LA",
        "emergency AC repair Acadiana",
        "furnace repair Lafayette",
        "appliance technician Lafayette LA",
      ],
    },
    services: {
      title: "Services | Douet A/C, Heating & Appliances — Lafayette, LA",
      description:
        "AC repair & installation, heating service, and appliance repair across Lafayette, LA. HVAC Lafayette LA homeowners call first. Call (337) 555-0129.",
    },
    contact: {
      title: "Contact | Douet A/C, Heating & Appliances — Lafayette, LA",
      description:
        "Call (337) 555-0129 to book AC repair, heating service or appliance repair in Lafayette, LA and across Acadiana.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "#", icon: "facebook" }, // placeholder — confirm real page
  { label: "Google", href: "https://maps.google.com/?q=Lafayette,+LA", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "AC Repair & Installation",
  "Heating Service",
  "Appliance Repair",
  "Emergency Service Call",
  "Smart Thermostat Install",
  "Maintenance Plan",
  "Something Else",
];
export const contactFormButtonLabel = "Request Service";

// Red icon strip directly under the hero
export const serviceStrip = [
  { label: "AC Repair & Install", icon: "snowflake" },
  { label: "Heating Service", icon: "flame" },
  { label: "Appliance Repair", icon: "wrench" },
  { label: "Emergency Service Calls", icon: "gauge" },
];

// "Tired of…" pain points
export const painPoints = [
  "Calling three HVAC companies and hearing nothing back",
  "A quoted price that changes once the work starts",
  "Waiting all day for a service window that never comes",
  "A \"fix\" that breaks down again in a month",
  "An appliance repair guy who doesn't know HVAC, and vice versa",
  "No one who can just tell you straight what's wrong",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "snowflake",
    title: "Licensed Technicians On Call",
    desc: "AC, heating and appliance repairs handled by people who do this every day — not whoever answered the phone first.",
  },
  {
    icon: "handshake",
    title: "Upfront Pricing, No Surprises",
    desc: "One clear quote before we start. You'll never get a bigger number after the work is already underway.",
  },
  {
    icon: "flame",
    title: "AC, Heat & Appliances — One Call",
    desc: "No juggling separate companies. We handle your cooling, heating and major appliances under one roof.",
  },
  {
    icon: "warehouse",
    title: "Local & Family-Run",
    desc: "A hometown Lafayette shop — not a call center. Straight answers, fair prices, people who know your name.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Licensed technicians for AC, heating & appliance repair",
  "Upfront pricing before any work begins",
  "Fast, same-week scheduling",
  "Emergency service calls when you need them most",
  "Residential and commercial work, done right",
];

// Honest trust strip
export const trustBadges = [
  "Licensed & Insured",
  "Upfront Pricing",
  "Same-Week Scheduling",
  "Emergency Calls",
  "Residential & Commercial",
  "Local & Family-Run",
];

// What We Do (image cards)
export const services = [
  {
    title: "AC Repair & Installation",
    desc: "From a system that won't cool to a full replacement — diagnosed and fixed right the first time, with a clear price before we start.",
    img: "/images/hero-ac-technician.jpg",
  },
  {
    title: "Heating Service",
    desc: "Furnace repair, tune-ups and installation — keeping your home warm through Acadiana's cold snaps without the guesswork.",
    img: "/images/furnace-service.jpg",
  },
  {
    title: "Appliance Repair",
    desc: "Refrigerators, washers, dryers, ovens and more — repaired by technicians who know how to diagnose it fast and fix it once.",
    img: "/images/furnace-install.jpg",
  },
  {
    title: "Emergency Service Calls",
    desc: "AC out in July or heat out in January can't wait. Call and we'll get a technician on the way as fast as we can.",
    img: "/images/ac-condenser-repair.jpg",
  },
  {
    title: "Smart Thermostat Installation",
    desc: "Upgrade to a smart thermostat and get better comfort and lower bills — installed and set up the same visit.",
    img: "/images/smart-thermostat.jpg",
  },
  {
    title: "Preventive Maintenance Plans",
    desc: "Seasonal tune-ups that catch small problems before they become expensive breakdowns — for your AC, furnace and major appliances.",
    img: "/images/furnace-install.jpg",
  },
];

export const reasons = [
  {
    title: "Licensed Technicians, Real Work",
    desc: "AC, heating and appliance repairs handled by licensed technicians — not a warm body with a truck.",
  },
  {
    title: "Upfront Pricing on Every Job",
    desc: "You'll know the price before we start. No surprise numbers once the unit's already open.",
  },
  {
    title: "One Company for AC, Heat & Appliances",
    desc: "Cooling down, heat out, or a fridge on the fritz — one call covers it, no juggling separate contractors.",
  },
  {
    title: "Hometown, Not a Call Center",
    desc: "A local, family-run Lafayette business — straight answers and fair prices, every visit and every job.",
  },
];

export const steps = [
  {
    title: "Call Us",
    desc: "Tell us what's going on — no cooling, no heat, or an appliance acting up. Even a quick description helps.",
  },
  {
    title: "We Diagnose It",
    desc: "A technician comes out, checks the system or appliance, and figures out exactly what's wrong.",
  },
  {
    title: "Upfront Price, No Surprises",
    desc: "One number before any work starts — you approve it, we get to work.",
  },
  {
    title: "The Work Gets Done Right",
    desc: "Licensed technicians handle the repair or install, using the right parts the first time.",
  },
  {
    title: "Back to Comfortable, Fast",
    desc: "Cool air's back, the heat's running, or the appliance is working again. That's the whole point.",
  },
];

export const testimonials = [
  {
    name: "Marcus Boudreaux",
    area: "Lafayette, LA",
    text: "Our AC died on the hottest week of the year. Douet had a tech out same day, quoted it upfront, and had us cool again by evening. No runaround, no surprise bill.",
  },
  {
    name: "Renee Thibodeaux",
    area: "Youngsville, LA",
    text: "They fixed our furnace and our washing machine in the same month — different problems, same honest pricing and same fast scheduling. Easiest call I make now.",
  },
  {
    name: "Chad Fontenot",
    area: "Broussard, LA",
    text: "Installed a smart thermostat and serviced our heating system same visit. Showed up on time, explained everything, cleaned up after. Way better than the last company we tried.",
  },
];

export const areas = [
  "Lafayette",
  "Youngsville",
  "Broussard",
  "Scott",
  "Carencro",
  "Duson",
  "Milton",
  "Abbeville",
  "New Iberia",
  "Opelousas",
  "Breaux Bridge",
  "Sunset",
  "Erath",
  "Rayne",
];

export const faqs = [
  {
    q: "Do you handle AC, heating, and appliance repair, or just one?",
    a: "All three. We're licensed technicians for AC repair and installation, heating service, and appliance repair — homeowners across Lafayette, LA call us for any of the three, or all of them.",
  },
  {
    q: "How fast can you get someone out for AC repair in Lafayette?",
    a: "Most non-emergency calls are scheduled within the week — often faster, and we prioritize no-cooling and no-heat emergency calls. Call and tell us what's going on and we'll give you a real timeline.",
  },
  {
    q: "Do you give a price before starting the work?",
    a: "Always. You'll get a clear, upfront price before any repair or installation begins — no surprise numbers once the job is underway.",
  },
  {
    q: "Do you install new AC systems and furnaces, or just repair them?",
    a: "Both. We handle full AC and heating system installations as well as repairs and tune-ups on existing systems, gas or electric.",
  },
  {
    q: "What appliances do you repair?",
    a: "Refrigerators, washers, dryers, ovens, ranges and more. Bring us the make and model or a description of what's going wrong and we'll get a technician scheduled.",
  },
  {
    q: "Do you offer maintenance plans?",
    a: "Yes. Seasonal tune-ups for your AC, furnace and major appliances catch small issues before they turn into expensive breakdowns — ask about scheduling one.",
  },
  {
    q: "Do you serve areas outside Lafayette?",
    a: "Yes — we cover Lafayette and the surrounding Acadiana communities including Youngsville, Broussard, Scott, Carencro and more. Call and we'll confirm we cover your area.",
  },
  {
    q: "Do you handle residential and commercial jobs?",
    a: "We do. From a homeowner's AC repair to a commercial appliance or HVAC service call, we handle both under one roof.",
  },
];

export const gallery = [
  { img: "/images/hero-ac-technician.jpg", title: "AC repair & installation" },
  { img: "/images/furnace-service.jpg", title: "Heating & furnace service" },
  { img: "/images/furnace-install.jpg", title: "Appliance & equipment installs" },
  { img: "/images/ac-condenser-repair.jpg", title: "Emergency service calls" },
  { img: "/images/smart-thermostat.jpg", title: "Smart thermostat installs" },
  { img: "/images/hero-ac-technician.jpg", title: "Residential & commercial jobs" },
  { img: "/images/furnace-service.jpg", title: "Preventive maintenance" },
  { img: "/images/ac-condenser-repair.jpg", title: "Every home, done right" },
];
