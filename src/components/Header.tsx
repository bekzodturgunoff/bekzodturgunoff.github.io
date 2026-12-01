import Link from "next/link";
import {LANGUAGES} from "@/lib/constants";
import {CONTACT} from "@/lib/site";
import type {I18n} from "@/i18n/types";

interface Props {
  t: I18n;
  lang: string;
  /** Path after the language, e.g. "" or "/case-study/bronuz", so the switcher keeps the page. */
  path: string;
}

const SHORT: Record<string, string> = {en: "EN", ru: "RU", ko: "KO", uz: "UZ"};

export default function Header({t, lang, path}: Props) {
  const home = `/${lang}`;
  return (
    <header className="masthead">
      <div className="wrap masthead-row">
        <Link href={home} className="masthead-name">
          {t.intro.name}
        </Link>
        <nav className="masthead-nav" aria-label="Main">
          <a href={`${home}#work`}>{t.nav.work}</a>
          <a href={`${home}#experience`}>{t.nav.experience}</a>
          <a href={`${home}#about`}>{t.nav.about}</a>
          <a href={`${home}#contact`}>{t.nav.contact}</a>
          <a href={CONTACT.resume} target="_blank" rel="noopener">
            {t.nav.resume}
          </a>
        </nav>
        <nav className="masthead-lang" aria-label="Language">
          {Object.keys(LANGUAGES).map((l) => (
            <Link key={l} href={`/${l}${path}`} hrefLang={l} aria-current={l === lang ? "true" : undefined}>
              {SHORT[l] ?? l}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
