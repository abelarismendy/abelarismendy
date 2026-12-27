import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { getDictionary, locales } from "@/lib/i18n";

export default function NotFound() {
  return (
    <main className="site-canvas not-found">
      {locales.map((locale) => {
        const { notFound } = getDictionary(locale);
        return (
          <div key={locale} data-locale={locale} className="section-shell">
            <p className="case-eyebrow">404</p>
            <h1>{notFound.title}</h1>
            <p>{notFound.copy}</p>
            <ButtonLink href="/" icon={<ArrowLeft aria-hidden="true" />}>
              {notFound.action}
            </ButtonLink>
          </div>
        );
      })}
    </main>
  );
}
