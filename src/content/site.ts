export type ProgramTone = "sand" | "dark" | "light";

export type Program = {
  id: string;
  number: string;
  title: string;
  short: string;
  description: string;
  actions: string[];
  tone: ProgramTone;
  icon: "period" | "mother" | "flower";
};

export type TimelineItem = {
  date: string;
  title: string;
  description: string;
  featured?: boolean;
};

export type GivingTier = {
  amount: number;
  amountUsd: string;
  label: string;
};

export const site = {
  name: "Afrifemfirst",
  fullName: "Afrifemfirst",
  tagline: "For every girl. For every mother.",
  description:
    "A new Nigerian charity working at the intersection of period poverty, maternal health, and feminist education for girls.",
  email: "Afrifemfirst@gmail.com",
  location: "Lagos, Nigeria",
  launch: "Community pilot",
  outreachLocation: "rural parts of Abuja",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/AfriFemFirst/" },
    { label: "TikTok", href: "https://www.tiktok.com/@afrifemfirst2" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61597341580417" },
    { label: "X", href: "https://x.com/afrifemfirst2?s=11" },
  ],
  nav: [
    { label: "Why we exist", href: "#why" },
    { label: "What we do", href: "#programs" },
    { label: "The plan", href: "#plan" },
    { label: "Get involved", href: "#involved" },
    { label: "Contact us", href: "#contact" },
  ],
  hero: {
    eyebrow: "An African initiative for girls and mothers",
    headline: ["No girl should choose between her", "period", "and her", "future."],
    body:
      "Afrifemfirst is building an Africa where periods don't end education, motherhood doesn't end lives, and every girl grows up knowing her body and her voice belong to her.",
    primaryCta: "Fund the first outreach",
    secondaryCta: "See the plan",
    note: "One community. One careful beginning. A model built to travel.",
  },
  stats: [
    {
      value: "1 in 10",
      label:
        "girls in sub-Saharan Africa miss school during their period — by some estimates, up to 20% of a school year.",
      source: "UNESCO",
    },
    {
      value: "993",
      label:
        "mothers die for every 100,000 live births in Nigeria, one of the highest maternal mortality ratios in the world.",
      source: "WHO / World Bank, 2023",
    },
    {
      value: "28.7%",
      label:
        "of the world's maternal deaths happen in Nigeria, despite the country holding about 2.4% of the world's population.",
      source: "WHO, 2023",
    },
  ],
  manifesto: {
    eyebrow: "Our why",
    headline: "Feminism, to us, starts with a girl who knows her body is hers.",
    paragraphs: [
      "Period poverty is not just a supply problem. It is a dignity problem. When a girl has no pad, no private place to change, and no adult she can ask, the world quietly teaches her that her body is a burden.",
      "Maternal mortality is not just a health statistic. It is a failure of care — a missing ride, a delayed referral, a clinic without gloves, a mother who was told to wait.",
      "And feminism is not a foreign idea imported into a girl's life. It is the everyday practice of giving her accurate information, safe spaces, and the confidence to name what she wants. We start early, because girls deserve more than survival. They deserve a life they get to shape.",
    ],
    vision:
      "An Africa where every girl can bleed without shame, every mother can birth without fear, and every girl can grow without limits.",
    mission:
      "To remove the everyday barriers that keep girls out of school and women out of safe care — with products, services, and feminist education that meet girls and mothers where they are.",
    objectives: [
      {
        title: "Make period dignity ordinary",
        body:
          "Pads, reusable kits, private changing spaces, and honest conversations in schools and communities.",
      },
      {
        title: "Make safe motherhood reachable",
        body:
          "Clean birth kits, emergency transport, referrals, and partnerships with midwives and local clinics.",
      },
      {
        title: "Make feminism early",
        body:
          "Girls' circles, age-appropriate body literacy, consent, confidence, and mentorship from women who have done it.",
      },
      {
        title: "Make change measurable",
        body:
          "Listen first. Track what we distribute, follow up, publish what we learn, and change what isn't working.",
      },
    ],
  },
  programs: [
    {
      id: "period-dignity",
      number: "01",
      title: "Period dignity",
      short: "A pad. A private place. A conversation without shame.",
      description:
        "We make the school day possible for girls who are currently choosing between their period and their classroom.",
      actions: [
        "Dignity kits with pads, new underwear, soap, and a discreet pouch",
        "Reusable pad workshops with local tailors",
        "School WASH audits: water, private changing spaces, bins, and teacher training",
        "Period-positive sessions for girls and boys",
      ],
      tone: "sand",
      icon: "period",
    },
    {
      id: "safe-motherhood",
      number: "02",
      title: "Safe motherhood",
      short: "A clean kit. A ride. A referral that arrives in time.",
      description:
        "We support the small, practical things that decide whether a mother reaches care before it is too late.",
      actions: [
        "Clean birth kits with sterile gloves, gauze, cord clamps, towels, and a baby blanket",
        "Emergency transport vouchers for women in labour",
        "Referral relationships with community health workers, midwives, and clinics",
        "Postpartum check-ins and mental health support",
      ],
      tone: "dark",
      icon: "mother",
    },
    {
      id: "feminist-futures",
      number: "03",
      title: "Feminist futures",
      short: "A room where a girl can ask anything — and be believed.",
      description:
        "We build the inner scaffolding of freedom: accurate information, strong boundaries, and the audacity to lead.",
      actions: [
        "Girls' circles for ages 10–18, led by trained local facilitators",
        "Body literacy: puberty, consent, boundaries, and reproductive health",
        "Mentorship with Nigerian women in health, law, tech, arts, and business",
        "Girl-led community projects with small seed grants",
      ],
      tone: "light",
      icon: "flower",
    },
  ] satisfies Program[],
  timeline: [
    {
      date: "Preparation",
      title: "Listen & build",
      description:
        "Community listening sessions, volunteer recruitment, partner conversations, and registration. Publicity begins.",
    },
    {
      date: "Pilot",
      title: "First outreach",
      description:
        "A community pilot in the rural parts of Abuja with dignity kits, safe-motherhood kits, and the first girls' circles.",
      featured: true,
    },
    {
      date: "Follow-up",
      title: "Learn in public",
      description:
        "Follow-up visits, feedback from girls and mothers, and our first honest impact report.",
    },
    {
      date: "Expansion",
      title: "Grow carefully",
      description:
        "Three states, thirty schools, and a volunteer network trained to hold the standard.",
    },
    {
      date: "Long term",
      title: "A model for Africa",
      description:
        "Share the playbook, partner locally, and take the model beyond Nigeria without losing its roots.",
    },
  ] satisfies TimelineItem[],
  givingTiers: [
    { amount: 2500, amountUsd: "$1.79", label: "Pads for one month" },
    { amount: 25000, amountUsd: "$17.88", label: "A waterproof bed for mothers" },
    { amount: 250000, amountUsd: "$178.76", label: "Solar power for a ward" },
  ] satisfies GivingTier[],
  supplyItems: [
    "New, sealed sanitary pads",
    "New underwear (all sizes)",
    "Reusable pad kits",
    "Soap, hand sanitiser, and wipes",
    "Clean birth kits (gloves, gauze, cord clamps, towels)",
    "Baby blankets",
    "Notebooks, pens, and backpacks",
    "Fuel vouchers and phone credit",
  ],
  volunteerRoles: [
    "Community outreach",
    "Healthcare professional",
    "Logistics & driving",
    "Content & social media",
    "Fundraising & partnerships",
    "Translation (Yoruba, Igbo, Hausa, Pidgin)",
    "Photography & video",
    "Legal & registration support",
  ],
  faqs: [
    {
      q: "Are you registered yet?",
      a: "Afrifemfirst is a newly forming charity in Nigeria. Registration is in progress. We will publish our registration details before the first public donation drive.",
    },
    {
      q: "Where will the first outreach happen?",
      a: "The first outreach will happen in the rural parts of Abuja.",
    },
    {
      q: "Can I donate physical items?",
      a: "Yes. We accept new, sealed pads, new underwear, clean birth kit supplies, and school materials. Register your donation and we will send the nearest drop-off address or arrange a bulk pickup.",
    },
    {
      q: "How will I know where my money goes?",
      a: "Every public donation will be tracked against a budget line and summarised in a simple impact report after each outreach. We will publish what worked, what didn't, and what we changed.",
    },
  ],
};
