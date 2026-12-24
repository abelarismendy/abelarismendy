"use client";

import { ArrowLeft } from "lucide-react";
import { useDict } from "@/components/i18n/language-provider";
import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  const dict = useDict();

  return (
    <main className="site-canvas not-found">
      <div className="section-shell">
        <p className="case-eyebrow">404</p>
        <h1>{dict.notFound.title}</h1>
        <p>{dict.notFound.copy}</p>
        <ButtonLink href="/" icon={<ArrowLeft aria-hidden="true" />}>
          {dict.notFound.action}
        </ButtonLink>
      </div>
    </main>
  );
}
