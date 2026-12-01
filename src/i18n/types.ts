/** One page of site copy. Facts (dates, employers, education) follow the résumé in /public. */

export interface Figure {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  /** URL segment of the case study: /{lang}/case-study/{slug} */
  slug: string;
  name: string;
  /** Shown in the work list, e.g. "2024 –" */
  period: string;
  /** One line under the name in the work list. */
  summary: string;
  role: string;
  stack: string;
  link: {label: string; href: string};
  /** Screenshot on the home page card; projects without one get a text card. */
  cover?: string;
  /** Case study page. */
  context: string;
  did: string[];
  outcome: string;
  figures: Figure[];
}

export interface Job {
  period: string;
  company: string;
  role: string;
  text: string;
}

export interface I18n {
  meta: {title: string; description: string};
  nav: {work: string; experience: string; about: string; contact: string; resume: string};
  intro: {
    name: string;
    role: string;
    location: string;
    lede: string;
    availability: string;
  };
  sections: {
    work: string;
    experience: string;
    education: string;
    skills: string;
    languages: string;
    about: string;
    contact: string;
  };
  projects: Project[];
  jobs: Job[];
  education: {period: string; school: string; detail: string}[];
  skills: {group: string; items: string}[];
  languages: {name: string; level: string}[];
  about: string[];
  contact: {
    text: string;
    email: string;
    telegram: string;
    github: string;
    phone: string;
    resume: string;
  };
  caseStudy: {
    back: string;
    role: string;
    period: string;
    stack: string;
    link: string;
    context: string;
    did: string;
    outcome: string;
    figure: string;
    next: string;
  };
  footer: string;
}
