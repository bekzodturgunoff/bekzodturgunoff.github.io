import type {Metadata} from "next";
import {SITE_URL, LANGUAGES, OG_LOCALE_MAP, DEFAULT_LANG} from "@/lib/constants";
import {getDictionary} from "@/i18n";
import Document from "@/components/Document";

type Props = {
  children: React.ReactNode;
  params: Promise<{lang: string}>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return Object.keys(LANGUAGES).map((lang) => ({lang}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {lang} = await params;
  const t = getDictionary(lang);
  const languages: Record<string, string> = {};
  for (const l of Object.keys(LANGUAGES)) languages[l] = `${SITE_URL}/${l}`;
  languages["x-default"] = `${SITE_URL}/${DEFAULT_LANG}`;

  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {languages, canonical: `${SITE_URL}/${lang}`},
    openGraph: {
      type: "profile",
      locale: OG_LOCALE_MAP[lang] ?? OG_LOCALE_MAP[DEFAULT_LANG],
      siteName: "itsbek.me",
      title: t.meta.title,
      description: t.meta.description,
      url: `${SITE_URL}/${lang}`,
      images: [{url: "/images/portrait.jpg", width: 873, height: 1019, alt: t.intro.name}],
    },
  };
}

export default async function LangLayout({children, params}: Props) {
  const {lang} = await params;
  return <Document lang={lang}>{children}</Document>;
}
