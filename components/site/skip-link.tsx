import { getDictionary, locales } from "@/lib/i18n";

export function SkipLink() {
  return (
    <a className="skip-link" href="#main">
      {locales.map((locale) => (
        <span key={locale} data-locale={locale}>{getDictionary(locale).actions.skip}</span>
      ))}
    </a>
  );
}
