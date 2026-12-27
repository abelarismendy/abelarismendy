import { getCaseStudy, type CaseSlug } from "@/lib/case-studies";
import { defaultLocale, getDictionary, locales } from "@/lib/i18n";
import { siteConfig } from "@/lib/profile";

// Run immediately after the buttons, even if the rest of the page is still loading.
const controls = `(() => {
  const group = document.querySelector('.lang-toggle');
  function select(lang) {
    document.documentElement.lang = lang;
    for (const button of group.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', button.value === lang);
      if (button.value === lang) {
        group.setAttribute('aria-label', button.dataset.label);
        document.title = button.dataset.title;
      }
    }
  }
  select(document.documentElement.lang);
  group.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    select(button.value);
    try { localStorage.setItem('abel-locale', button.value); } catch {}
  });
})();`;

export function LanguageToggle({ slug }: { slug: CaseSlug }) {
  const study = getCaseStudy(slug);

  return (
    <>
      <div className="lang-toggle" role="group" aria-label={getDictionary(defaultLocale).actions.language}>
        {locales.map((code) => (
          <button
            key={code}
            type="button"
            className="lang-toggle__option"
            value={code}
            data-title={`${study[code].company}: ${study[code].title} | ${siteConfig.name}`}
            data-label={getDictionary(code).actions.language}
            aria-pressed={code === defaultLocale}
          >
            {code.toUpperCase()}
          </button>
        ))}
      </div>
      <script id="case-controls" dangerouslySetInnerHTML={{ __html: controls }} />
    </>
  );
}
