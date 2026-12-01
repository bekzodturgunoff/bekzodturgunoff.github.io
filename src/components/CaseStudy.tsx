import Image from "next/image";
import Link from "next/link";
import Header from "./Header";
import {web} from "@/lib/img";
import Footer from "./Footer";
import type {I18n, Project} from "@/i18n/types";

interface Props {
  t: I18n;
  lang: string;
  project: Project;
}

export default function CaseStudy({t, lang, project: p}: Props) {
  const c = t.caseStudy;
  const i = t.projects.findIndex((x) => x.slug === p.slug);
  const next = t.projects[(i + 1) % t.projects.length];

  return (
    <>
      <Header t={t} lang={lang} path={`/case-study/${p.slug}`} />
      <main>
        <article>
          <div className="wrap intro">
            <p className="intro-meta">
              <Link href={`/${lang}#work`}>← {c.back}</Link>
            </p>
            <h1 className="cs-title">{p.name}</h1>
            <p className="cs-summary">{p.summary}</p>
            <dl className="cs-meta">
              <div>
                <dt>{c.role}</dt>
                <dd>{p.role}</dd>
              </div>
              <div>
                <dt>{c.period}</dt>
                <dd>{p.period}</dd>
              </div>
              <div>
                <dt>{c.stack}</dt>
                <dd>{p.stack}</dd>
              </div>
              <div>
                <dt>{c.link}</dt>
                <dd>
                  <a href={p.link.href} target="_blank" rel="noopener">
                    {p.link.label}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <section className="wrap section">
            <h2 className="section-label">{c.context}</h2>
            <div className="section-body prose">
              <p>{p.context}</p>
            </div>
          </section>

          <section className="wrap section">
            <h2 className="section-label">{c.did}</h2>
            <div className="section-body prose">
              <ul className="cs-list">
                {p.did.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="wrap section">
            <h2 className="section-label">{c.outcome}</h2>
            <div className="section-body prose">
              <p>{p.outcome}</p>
            </div>
          </section>

          {p.figures.length > 0 && (
            <div className="wrap figures">
              {p.figures.map((f, n) => (
                <figure key={f.src} className="plate">
                  <Image src={web(f.src)} alt={f.alt} width={1600} height={1000} sizes="(max-width: 1100px) 100vw, 1040px" />
                  <figcaption>
                    <span className="plate-no">
                      {c.figure} {n + 1}
                    </span>
                    {f.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          <nav className="wrap section next" aria-label={c.next}>
            <h2 className="section-label">{c.next}</h2>
            <div className="section-body">
              <Link href={`/${lang}/case-study/${next.slug}`} className="next-link">
                <span className="work-name">{next.name}</span>
                <span className="work-summary">{next.summary}</span>
              </Link>
            </div>
          </nav>
        </article>
      </main>
      <Footer t={t} />
    </>
  );
}
