import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {getDictionary} from "@/i18n";
import {LANGUAGES, SITE_URL} from "@/lib/constants";
import {CASE_STUDY_SLUGS} from "@/lib/caseStudies";
import CaseStudy from "@/components/CaseStudy";

type Props = {params: Promise<{lang: string; slug: string}>};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(LANGUAGES).flatMap((lang) => CASE_STUDY_SLUGS.map((slug) => ({lang, slug})));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {lang, slug} = await params;
  const t = getDictionary(lang);
  const p = t.projects.find((x) => x.slug === slug);
  if (!p) return {};
  const languages: Record<string, string> = {};
  for (const l of Object.keys(LANGUAGES)) languages[l] = `${SITE_URL}/${l}/case-study/${slug}`;
  return {
    title: `${p.name} — ${t.intro.name}`,
    description: p.summary,
    alternates: {languages, canonical: `${SITE_URL}/${lang}/case-study/${slug}`},
    openGraph: {
      title: `${p.name} — ${t.intro.name}`,
      description: p.summary,
      images: p.figures[0] ? [{url: p.figures[0].src}] : undefined,
    },
  };
}

export default async function CaseStudyPage({params}: Props) {
  const {lang, slug} = await params;
  const t = getDictionary(lang);
  const project = t.projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return <CaseStudy t={t} lang={lang} project={project} />;
}
