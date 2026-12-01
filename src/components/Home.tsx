import Image from "next/image";
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import {CONTACT} from "@/lib/site";
import type {I18n} from "@/i18n/types";

interface Props {
  t: I18n;
  lang: string;
}

/** A labelled section: the label in the left column, the content on the right. */
function Section({id, label, children}: {id: string; label: string; children: React.ReactNode}) {
  return (
    <section id={id} className="wrap section">
      <h2 className="section-label">{label}</h2>
      <div className="section-body">{children}</div>
    </section>
  );
}

export default function Home({t, lang}: Props) {
  return (
    <>
      <Header t={t} lang={lang} path="" />
      <main>
        <div className="wrap intro">
          <p className="intro-meta">
            {t.intro.role}
            <span aria-hidden="true"> · </span>
            {t.intro.location}
          </p>
          <h1 className="intro-lede">{t.intro.lede}</h1>
          <p className="intro-note">{t.intro.availability}</p>
        </div>

        <Section id="work" label={t.sections.work}>
          <ol className="worklist">
            {t.projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/${lang}/case-study/${p.slug}`} className="work-row">
                  <span className="work-period">{p.period}</span>
                  <span className="work-main">
                    <span className="work-name">{p.name}</span>
                    <span className="work-summary">{p.summary}</span>
                  </span>
                  <span className="work-stack">{p.stack}</span>
                </Link>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="experience" label={t.sections.experience}>
          <dl className="entries">
            {t.jobs.map((j) => (
              <div key={j.company} className="entry">
                <dt className="entry-period">{j.period}</dt>
                <dd>
                  <p className="entry-title">
                    {j.role}, <span className="entry-org">{j.company}</span>
                  </p>
                  <p className="entry-text">{j.text}</p>
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" label={t.sections.education}>
          <dl className="entries">
            {t.education.map((e) => (
              <div key={e.school} className="entry">
                <dt className="entry-period">{e.period}</dt>
                <dd>
                  <p className="entry-title">{e.school}</p>
                  <p className="entry-text">{e.detail}</p>
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="skills" label={t.sections.skills}>
          <dl className="entries">
            {t.skills.map((s) => (
              <div key={s.group} className="entry">
                <dt className="entry-period">{s.group}</dt>
                <dd className="entry-text">{s.items}</dd>
              </div>
            ))}
            <div className="entry">
              <dt className="entry-period">{t.sections.languages}</dt>
              <dd className="entry-text">
                {t.languages.map((l, i) => (
                  <span key={l.name}>
                    {l.name} <span className="muted">({l.level})</span>
                    {i < t.languages.length - 1 ? ", " : ""}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </Section>

        <Section id="about" label={t.sections.about}>
          <div className="about">
            <div className="prose">
              {t.about.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
            <figure className="portrait">
              <Image src="/images/portrait.w700.webp" alt={t.intro.name} width={700} height={817} sizes="(max-width: 860px) 50vw, 220px" />
            </figure>
          </div>
        </Section>

        <Section id="contact" label={t.sections.contact}>
          <p className="prose contact-text">{t.contact.text}</p>
          <dl className="entries contact">
            <div className="entry">
              <dt className="entry-period">{t.contact.email}</dt>
              <dd>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </dd>
            </div>
            <div className="entry">
              <dt className="entry-period">{t.contact.telegram}</dt>
              <dd>
                <a href={`https://t.me/${CONTACT.telegram}`} target="_blank" rel="noopener">
                  @{CONTACT.telegram}
                </a>
              </dd>
            </div>
            <div className="entry">
              <dt className="entry-period">{t.contact.github}</dt>
              <dd>
                <a href={`https://github.com/${CONTACT.github}`} target="_blank" rel="noopener">
                  github.com/{CONTACT.github}
                </a>
              </dd>
            </div>
            <div className="entry">
              <dt className="entry-period">{t.contact.resume}</dt>
              <dd>
                <a href={CONTACT.resume} target="_blank" rel="noopener">
                  PDF
                </a>
              </dd>
            </div>
          </dl>
        </Section>
      </main>
      <Footer t={t} />
    </>
  );
}
