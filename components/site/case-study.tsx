"use client";

import { useEffect } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Mail } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { LanguageToggle } from "@/components/i18n/language-toggle";
import { CaseFigure } from "@/components/site/case-figure";
import { SiteFooter } from "@/components/site/site-footer";
import { SkipLink } from "@/components/site/skip-link";
import { ButtonLink } from "@/components/ui/button-link";
import { caseSlugs, getCaseStudy, type CaseSlug } from "@/lib/case-studies";
import { keepTitle } from "@/lib/keep-title";
import { siteConfig } from "@/lib/profile";

export function CaseStudy({ slug }: { slug: CaseSlug }) {
  const { locale, dict } = useLanguage();
  const study = getCaseStudy(slug)[locale];
  const next = caseSlugs[(caseSlugs.indexOf(slug) + 1) % caseSlugs.length];

  useEffect(() => keepTitle(`${study.company}: ${study.title} | ${siteConfig.name}`), [study]);

  return (
    <>
      <SkipLink />
      <div className="site-canvas" id="top">
        <header className="case-nav section-shell">
          <a href="/#projects">
            <ArrowLeft aria-hidden="true" />
            <span>
              {siteConfig.name} / {dict.nav.projects}
            </span>
          </a>
          <LanguageToggle />
        </header>
        <main id="main" className="section-shell case-main">
          <header className="case-hero">
            <p className="case-eyebrow">{study.company}</p>
            <h1>{study.title}</h1>
            <p className="case-intro">{study.intro}</p>
            <dl className="case-facts">
              {study.facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </header>

          <CaseFigure figure={study.hero} priority />

          <div className="case-body">
            {study.sections.map((section) => (
              <section key={section.title}>
                <div className="case-text">
                  {section.label ? <p className="case-eyebrow">{section.label}</p> : null}
                  <h2>{section.title}</h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.figures ? (
                  <div className={section.figures.length > 1 ? "case-figures case-figures--pair" : "case-figures"}>
                    {section.figures.map((figure) => (
                      <CaseFigure key={figure.caption} figure={figure} />
                    ))}
                  </div>
                ) : null}
              </section>
            ))}
          </div>

          {study.note ? <p className="case-note">{study.note}</p> : null}

          <div className="case-end">
            {next !== slug ? (
              <a className="case-next" href={`/work/${next}/`}>
                <span>{dict.actions.nextCase}</span>
                <strong>
                  {getCaseStudy(next)[locale].company}
                  <ArrowRight aria-hidden="true" />
                </strong>
              </a>
            ) : null}
            <div className="case-end__actions">
              {study.link ? (
                <ButtonLink
                  href={study.link.href}
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                  icon={<ExternalLink aria-hidden="true" />}
                  iconPosition="end"
                >
                  {study.link.label}
                </ButtonLink>
              ) : null}
              <ButtonLink href={`mailto:${siteConfig.email}`} icon={<Mail aria-hidden="true" />}>
                {dict.actions.discussCase}
              </ButtonLink>
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
