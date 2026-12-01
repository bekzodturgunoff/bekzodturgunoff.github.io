import type {I18n} from "./types";
import en from "./en";

const [octo, landing, bron, bot] = en.projects;

const uz: I18n = {
  meta: {
    title: "Bekzod Turgunov — Octopos hammuassisi va COO",
    description:
      "O'zbekiston va Janubiy Koreyadagi restoran, kafe va do'konlar uchun kassa va biznes tizimi Octopos'ning hammuassisi va operatsion direktori. Namanganda yashayman.",
  },
  nav: {work: "Ishlar", experience: "Tajriba", about: "Men haqimda", contact: "Aloqa", resume: "Rezyume (PDF)"},
  intro: {
    name: "Bekzod Turgunov",
    role: "Octopos hammuassisi va COO",
    location: "Namangan, O'zbekiston",
    lede:
      "Men restoran, kafe va do'konlar uchun kassa va biznes tizimi Octopos'ni hamkorlarim bilan asos solganman. Savdo va mijozlar bilan ishlashni boshqaraman — hozirgacha Octopos'ning har bir mijozini men ulaganman — hamda saytimizni va frontendning bir qismini yarataman.",
    availability: "Hozir Octopos'da to'liq stavkada ishlayman.",
  },
  sections: {
    work: "Tanlangan ishlar",
    experience: "Tajriba",
    education: "Ta'lim",
    skills: "Ko'nikmalar",
    languages: "Tillar",
    about: "Men haqimda",
    contact: "Aloqa",
  },
  projects: [
    {
      ...octo,
      summary: "Restoran, kafe va do'konlar uchun 8 ta bog'langan ilova: kassalar, oshxona ekrani, QR menyu, onlayn do'kon, yetkazib berish va egasi paneli.",
      role: "Hammuassis va COO",
      context:
        "Octopos qog'oz cheklar va pul qutisi bilan ishlaydigan oilaviy kafedan boshlangan: yopilish paytida kun aslida qancha daromad qilganini hech kim ayta olmasdi. Hammuassisim Avazbek o'sha kafe uchun birinchi versiyani yozdi, keyin boshqa egalar ham so'rashdi. Bugun Octopos — bitta jonli tizimdagi 8 ta ilova, internet uzilganda ham savdo to'xtamaydi.",
      did: [
        "Octopos'ning har bir mijozini o'zim ulaganman, o'rnatganman va o'rgatganman; jamoa bilan qo'llab-quvvatlashni yuritaman.",
        "Kundalik operatsion ishlarni hamda yangi egalarni olib keladigan bepul sinov va demo ro'yxatini yuritaman.",
        "octopos.uz saytini va mahsulotning o'zbek, rus, ingliz, koreys va turk tillaridagi tarjimalarini qildim.",
        "Ilovalarni boshqaradigan CTO'miz bilan birga panel frontendida ishlayman va kassadagi holat xatolarini tuzatganman.",
        "President Tech Award 2026 finalida Octopos'ni taqdim etdim.",
      ],
      outcome: "2026-yil noyabrigacha Octopos orqali O'zbekiston va Janubiy Koreyadagi 21 ta biznesda 185 000 dan ortiq buyurtma va taxminan 1,9 mln dollarlik savdo o'tdi.",
      figures: [
        {...octo.figures[0], caption: "Kassa terminali: ish vaqtidagi menyu."},
        {...octo.figures[1], caption: "To'lov: qaytim, hisobni bo'lish va qisman karta to'lovi."},
        {...octo.figures[2], caption: "Har bir stol holati va ofitsianti ko'rinadigan zal rejasi."},
        {...octo.figures[3], caption: "Oshxona ekrani: tayyorlanish vaqti bo'yicha buyurtmalar."},
        {...octo.figures[4], caption: "Panel: savdo va biznes ko'rinishi."},
        {...octo.figures[5], caption: "Ombor: qoldiqlar va yetkazib beruvchi hisob-fakturalari."},
      ],
    },
    {
      ...landing,
      name: "Octopos sayti",
      summary: "Bepul sinov ro'yxatdan o'tishi va demo so'rovi bilan mahsulot sayti.",
      role: "Frontend dasturchi",
      context:
        "Oldingi sayt mahsulotni uzun matnlar bilan tushuntirar, demo so'rash esa qiyin edi. Maqsad — restoran egasini bepul sinov yoki demoga olib boradigan tushunarli va tez sayt.",
      did: [
        "Saytni katta dizaynerning maketlari asosida Astro va Tailwind CSS'da, mijoz tomonida deyarli JavaScript'siz qurdim.",
        "Kassa, oshxona ekrani va panel birga qanday ishlashini ko'rsatadigan interaktiv namunalar yaratdim.",
        "Bepul sinovga ro'yxatdan o'tish va demo so'rovi formasini qildim.",
        "SEO tuzilmasi, metama'lumotlar va tarjimalarni sozladim, rasmlar va yuklanish tezligini yaxshiladim.",
      ],
      outcome: "octopos.uz manzilida ishlamoqda.",
      figures: [
        {...landing.figures[0], caption: "Oldin: uzun matn va yashiringan ro'yxatdan o'tish."},
        {...landing.figures[1], caption: "Keyin: avval mahsulot, sinovgacha aniq yo'l."},
      ],
    },
    {
      ...bron,
      summary: "O'zbekistondagi sport maydonlari, kafelar va tadbir zallarini band qilish platformasi.",
      role: "Shaxsiy loyiha — dizayn va dasturlash",
      context:
        "O'zbekistonda maydon yoki stol band qilish uchun odatda Instagram'dan raqam topib, Telegram'da javob kutiladi. BronUz joylar, bo'sh vaqtlar va bronlarni bir joyga jamlaydi.",
      did: [
        "Bitta ilovada uch rol: band qiluvchi mijozlar, boshqaruvchi joy egalari va joylarni tasdiqlovchi administrator.",
        "Qator darajasidagi himoyaga ega 13 jadvalli Supabase backend, muhim admin amallari ma'lumotlar bazasi funksiyalari orqali.",
        "Xarita va filtrlar holati URL'da saqlanadi, qidiruvni havola bilan ulashish mumkin.",
        "Joy egasi paneli: bronlar kalendari, vaqt oralig'i sozlamalari va daromad grafiklari.",
        "Yangi bronlar haqida Telegram xabarlari va bir kun oldin eslatma; veb-ilova sifatida o'rnatiladi.",
      ],
      outcome: "Ishlaydigan demo bronuz.vercel.app manzilida.",
      figures: [
        {...bron.figures[0], caption: "Qidiruv: xarita, toifalar va URL'dagi filtrlar."},
        {...bron.figures[1], caption: "Bo'sh vaqtlari ko'rinadigan joy sahifasi."},
        {...bron.figures[2], caption: "Joy egasi paneli: bronlar va daromad."},
        {...bron.figures[3], caption: "Joylarni tasdiqlash uchun admin paneli."},
      ],
    },
    {
      ...bot,
      name: "Shaxsiy yordamchi",
      summary: "Ingliz, rus va o'zbek tillarida oddiy xabarlarga javob beradigan Telegram yordamchisi.",
      role: "Shaxsiy loyiha — backend",
      context:
        "Narx va muddatlar haqidagi bir xil savollar uch tilda, istalgan vaqtda kelardi. Menga o'zim javob bergandek javob beradigan va muhim narsalarni menga uzatadigan yordamchi kerak edi.",
      did: [
        "Suhbat holati, foydalanuvchi profillari va uzoq muddatli ma'lumotlar Cloudflare KV'da saqlanadi.",
        "Bir model limitga yetsa, boshqa til modellariga avtomatik o'tadi.",
        "Ingliz, rus va o'zbek tilini og'ir kutubxonalarsiz aniqlaydi.",
        "Shoshilinch muammolar yoki alohida narx so'rovlari bot emas, menga yuboriladi.",
        "Oddiy matn bilan eslatmalar, ertalabki xulosa va dolzarb ma'lumot uchun veb-qidiruv.",
        "Loglarni ko'rish va modelni almashtirish uchun parol bilan himoyalangan kichik admin sahifa.",
      ],
      outcome: "Cloudflare va model provayderlarining bepul tariflarida ishlaydi. Sinab ko'ring: @itsbek_bot.",
    },
  ],
  jobs: [
    {
      period: "– 2027",
      company: "Octopos (avvalgi KDSX)",
      role: "Hammuassis va COO",
      text:
        "O'zbekiston va Janubiy Koreyadagi restoran, kafe va do'konlar ishlatadigan kassa va biznes platformasining savdosi, mijozlarni ulash va qo'llab-quvvatlashni boshqaraman. Kompaniya saytini ham qilaman va frontendda ishlayman.",
    },
    {
      period: "2026-yil mart — may",
      company: "Darwin Intelligence",
      role: "Frontend dasturchi",
      text: "Real GPT va Real STT kabi korporativ AI mahsulotlari interfeyslari: model javoblarini ko'rsatish, texnik SEO va semantik HTML.",
    },
    {
      period: "2022-yil aprel — 2023-yil fevral",
      company: "Sitelabs",
      role: "Mijozlar bilan ishlash menejeri",
      text: "Xorijiy mijozlar va dasturchilar jamoasi o'rtasidagi aloqani yuritdim.",
    },
  ],
  education: [
    {
      period: "2026",
      school: "Sejong universiteti, Seul",
      detail:
        "Bakalavr: mehmonxona va turizm menejmenti; ikkinchi oliy ta'lim — axborot xavfsizligi (2027-yilgacha). C, ilg'or C va assembler kurslari.",
    },
    {
      period: "2018",
      school: "Transport va axborot texnologiyalari kolleji",
      detail: "Kompyuter va dasturiy injiniring texnigi.",
    },
  ],
  skills: [
    {group: "Frontend", items: en.skills[0].items},
    {group: "Backend", items: en.skills[1].items},
    {group: "Boshqa", items: "Figma, Git, SEO, axborot xavfsizligi, C, assembler"},
  ],
  languages: [
    {name: "O'zbek", level: "ona tili"},
    {name: "Ingliz", level: "yuqori (C1)"},
    {name: "Rus", level: "boshlang'ich (A2)"},
    {name: "Koreys", level: "asosiy (A1)"},
  ],
  about: [
    "Octopos'da men egalar va mahsulot o'rtasidaman: uni sotaman, joylarga o'rnataman va mijozlarga nima kerakligini jamoaga yetkazaman. Kod ham yozaman — asosan TypeScript va React'da frontend — bu egalarning muammosini biz qura oladigan narsaga aylantirishni osonlashtiradi.",
    "Seuldagi Sejong universitetida mehmonxona va turizmni o'qiganman, hozir u yerda axborot xavfsizligi bo'yicha ikkinchi oliy ta'limni tugatyapman.",
    "Namanganda yashayman va ishlayman.",
  ],
  contact: {
    text: "Eng yaxshisi — elektron pochta. Odatda bir kun ichida javob beraman.",
    email: "Pochta",
    telegram: "Telegram",
    github: "GitHub",
    phone: "Telefon",
    resume: "Rezyume",
  },
  caseStudy: {
    back: "Barcha ishlar",
    role: "Rol",
    period: "Yil",
    stack: "Texnologiyalar",
    link: "Havola",
    context: "Vaziyat",
    did: "Nima qildim",
    outcome: "Natija",
    figure: "Rasm",
    next: "Keyingisi",
  },
  footer: "Bekzod Turgunov",
};

export default uz;
