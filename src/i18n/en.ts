import type {I18n} from "./types";

const en: I18n = {
  meta: {
    title: "Bekzod Turgunov — Co-founder & COO of Octopos",
    description:
      "Co-founder and COO of Octopos, the point-of-sale and business system for restaurants, cafés and shops in Uzbekistan and South Korea. Based in Namangan.",
  },
  nav: {work: "Work", experience: "Experience", about: "About", contact: "Contact", resume: "Résumé (PDF)"},
  intro: {
    name: "Bekzod Turgunov",
    role: "Co-founder & COO, Octopos",
    location: "Namangan, Uzbekistan",
    lede:
      "I co-founded Octopos, the point-of-sale and business system for restaurants, cafés and shops. I lead sales and customer success — every Octopos client so far was signed and set up by me — and I build our website and parts of the frontend.",
    availability: "Currently working full-time at Octopos.",
  },
  sections: {
    work: "Selected work",
    experience: "Experience",
    education: "Education",
    skills: "Skills",
    languages: "Languages",
    about: "About",
    contact: "Contact",
  },
  projects: [
    {
      slug: "octopos-apps",
      cover: "/images/projects/octopos_apps/dash_1.webp",
      name: "Octopos",
      period: "2024 –",
      summary: "Eight connected apps for restaurants, cafés and shops: tills, kitchen screen, QR menu, online store, delivery and the owner's dashboard.",
      role: "Co-founder & COO",
      stack: "React, TypeScript, Tailwind CSS, TanStack Query, Zustand",
      link: {label: "octopos.uz", href: "https://octopos.uz"},
      context:
        "Octopos began in a family café that ran on paper tickets and a cash box: at closing, nobody could say what the day had really earned. My co-founder Avazbek wrote the first version for that café, and other owners saw it and asked for it. Today Octopos is eight apps that share one live system and keep a venue selling even when the internet drops.",
      did: [
        "Signed, installed and onboarded every Octopos client, and run customer support with the team.",
        "Run day-to-day operations and the free-trial and demo sign-up that brings new owners in.",
        "Built the octopos.uz website and the product’s translations into Uzbek, Russian, English, Korean and Turkish.",
        "Work on the dashboard’s frontend and fixed state bugs in the till, alongside our CTO, who leads the apps.",
        "Presented Octopos in the final of the President Tech Award 2026.",
      ],
      outcome: "By November 2026, more than 185,000 orders and about $1.9 million in sales had gone through Octopos, for 21 businesses in Uzbekistan and South Korea.",
      figures: [
        {src: "/images/projects/octopos_apps/pos_1.webp", alt: "Octopos POS menu grid", caption: "POS terminal: the menu grid used during service."},
        {src: "/images/projects/octopos_apps/pos_2.webp", alt: "Octopos POS payment screen", caption: "Payment: change, split bills and partial card payments."},
        {src: "/images/projects/octopos_apps/pos_3.webp", alt: "Octopos table floor plan", caption: "The floor plan, with each table's status and waiter."},
        {src: "/images/projects/octopos_apps/kitchen_1.webp", alt: "Octopos kitchen display", caption: "Kitchen display: tickets ordered by preparation time."},
        {src: "/images/projects/octopos_apps/dash_1.webp", alt: "Octopos dashboard", caption: "Dashboard: sales and the business overview."},
        {src: "/images/projects/octopos_apps/dash_3.webp", alt: "Octopos inventory screen", caption: "Inventory: stock levels and supplier invoices."},
      ],
    },
    {
      slug: "octopos-landing",
      cover: "/images/projects/octopos/octopos.webp",
      name: "Octopos website",
      period: "2026",
      summary: "The public product site, with a free-trial sign-up and demo requests.",
      role: "Frontend developer",
      stack: "Astro, Tailwind CSS",
      link: {label: "octopos.uz", href: "https://octopos.uz"},
      context:
        "The earlier site explained the product in long blocks of text, and requesting a demo was hard to find. The goal was a clear, fast site that leads restaurant owners to a trial or a demo.",
      did: [
        "Built the site in Astro and Tailwind CSS from a senior designer's layouts, with almost no client-side JavaScript.",
        "Made interactive previews that show how the POS, kitchen display and dashboard work together.",
        "Built the free-trial sign-up and the demo request form.",
        "Set up the SEO structure, metadata and translations, and tuned images and load speed.",
      ],
      outcome: "Live at octopos.uz.",
      figures: [
        {src: "/images/projects/octopos/octopos_before.webp", alt: "Octopos website before the redesign", caption: "Before: long text blocks and a hidden sign-up."},
        {src: "/images/projects/octopos/octopos.webp", alt: "Octopos website after the redesign", caption: "After: the product first, a clear path to a trial."},
      ],
    },
    {
      slug: "bronuz",
      cover: "/images/projects/bronuz/bronuz_homepage_2.webp",
      name: "BronUz",
      period: "2026",
      summary: "A booking marketplace for sports pitches, cafés and event venues in Uzbekistan.",
      role: "Personal project — design and development",
      stack: "React, TypeScript, Supabase, PostgreSQL, Leaflet",
      link: {label: "bronuz.vercel.app", href: "https://bronuz.vercel.app"},
      context:
        "Booking a pitch or a table in Uzbekistan usually means finding a phone number on Instagram and waiting for a reply on Telegram. BronUz puts venues, free slots and bookings in one place.",
      did: [
        "Three roles in one app: customers who book, venue owners who manage, and an administrator who approves venues.",
        "A Supabase backend of 13 tables protected by row-level security, with sensitive admin actions behind database functions.",
        "A map and filters whose state lives in the URL, so a search can be shared as a link.",
        "An owner dashboard with a booking calendar, time-slot settings and revenue charts.",
        "Telegram notifications for new bookings and reminders the day before; installable as a web app.",
      ],
      outcome: "A working demo is online at bronuz.vercel.app.",
      figures: [
        {src: "/images/projects/bronuz/bronuz_homepage_2.webp", alt: "BronUz search with map", caption: "Search: map, categories and filters kept in the URL."},
        {src: "/images/projects/bronuz/bronuz_venue.webp", alt: "BronUz venue page", caption: "A venue page with free time slots."},
        {src: "/images/projects/bronuz/bronuz_business.webp", alt: "BronUz owner dashboard", caption: "Owner dashboard: bookings and revenue."},
        {src: "/images/projects/bronuz/bronuz_admin.webp", alt: "BronUz admin panel", caption: "Admin panel for approving venues."},
      ],
    },
    {
      slug: "telegram-bot",
      name: "Personal assistant",
      period: "2026",
      summary: "A Telegram assistant that answers routine messages in English, Russian and Uzbek.",
      role: "Personal project — backend",
      stack: "TypeScript, Cloudflare Workers, KV, Gemini, Groq, grammY",
      link: {label: "@itsbek_bot", href: "https://t.me/itsbek_bot"},
      context:
        "Routine questions about prices and availability arrived in three languages and at all hours. I wanted an assistant that answers them the way I would and passes anything important to me.",
      did: [
        "Conversation state, user profiles and long-term facts stored in Cloudflare KV.",
        "Automatic fallback between several language models when one is rate-limited.",
        "Language detection for English, Russian and Uzbek without heavy libraries.",
        "Messages about urgent problems or custom pricing are flagged for me instead of answered.",
        "Reminders set in plain language, a morning summary and web search for current facts.",
        "A small password-protected admin page for reading logs and switching models.",
      ],
      outcome: "Runs on the free tiers of Cloudflare and the model providers. Try it at @itsbek_bot.",
      figures: [],
    },
  ],
  jobs: [
    {
      period: "Jan 2024 – present",
      company: "Octopos (formerly KDSX)",
      role: "Co-founder & COO",
      text:
        "Run sales, onboarding and customer success for a point-of-sale and business platform used by restaurants, cafés and shops in Uzbekistan and South Korea. Also build the company website and work on the frontend.",
    },
    {
      period: "Mar – May 2026",
      company: "Darwin Intelligence",
      role: "Frontend developer",
      text:
        "Interfaces for enterprise AI products, including Real GPT and Real STT: presenting structured model output, technical SEO and semantic HTML.",
    },
    {
      period: "Apr 2022 – Feb 2023",
      company: "Sitelabs",
      role: "Client relations manager",
      text: "Coordinated between foreign clients and the development team.",
    },
  ],
  education: [
    {
      period: "– 2027",
      school: "Sejong University, Seoul",
      detail:
        "Bachelor's degree in Hospitality and Tourism Management, and a second degree in Information Security (to 2027). Courses in C, advanced C and assembly.",
    },
    {
      period: "2018",
      school: "Transport and Information Technologies College",
      detail: "Computer and software engineering technician.",
    },
  ],
  skills: [
    {group: "Frontend", items: "TypeScript, React, Next.js, Astro, Tailwind CSS, TanStack Query, Zustand, HTML, CSS"},
    {group: "Backend", items: "Node.js, Supabase, PostgreSQL, Cloudflare Workers"},
    {group: "Other", items: "Figma, Git, SEO, information security, C, assembly"},
  ],
  languages: [
    {name: "Uzbek", level: "native"},
    {name: "English", level: "advanced (C1)"},
    {name: "Russian", level: "elementary (A2)"},
    {name: "Korean", level: "basic (A1)"},
  ],
  about: [
    "At Octopos I sit between the owners and the product: I sell it, set it up in their venues and bring what they need back to the team. I also write code, mostly frontend in TypeScript and React, which makes it easier to turn an owner's problem into something we can build.",
    "I studied hospitality and tourism at Sejong University in Seoul, and I am finishing a second degree there in information security.",
    "I live and work in Namangan, Uzbekistan.",
  ],
  contact: {
    text: "Email is the best way to reach me. I usually reply within a day.",
    email: "Email",
    telegram: "Telegram",
    github: "GitHub",
    phone: "Phone",
    resume: "Résumé",
  },
  caseStudy: {
    back: "All work",
    role: "Role",
    period: "Year",
    stack: "Stack",
    link: "Link",
    context: "Context",
    did: "What I did",
    outcome: "Outcome",
    figure: "Fig.",
    next: "Next",
  },
  footer: "Bekzod Turgunov",
};

export default en;
