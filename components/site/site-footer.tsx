"use client";

import type { ComponentType, SVGProps } from "react";
import { AtSign, FileText } from "lucide-react";
import { siteConfig } from "@/lib/profile";
import { BehanceIcon, GitHubIcon, LinkedInIcon, VimeoIcon } from "@/components/site/brand-icons";
import { useDict } from "@/components/i18n/language-provider";

const socialIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Vimeo: VimeoIcon,
  Behance: BehanceIcon,
  Email: AtSign
};

export function SiteFooter() {
  const dict = useDict();

  return (
    <footer className="site-footer">
      <div className="section-shell site-footer__inner">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
        <div className="site-footer__links">
          {siteConfig.cvPath ? (
            <a href={siteConfig.cvPath} target="_blank" rel="noreferrer">
              <FileText aria-hidden="true" />
              {dict.actions.downloadCv}
            </a>
          ) : null}
          {siteConfig.social.map((item) => {
            const Icon = socialIcons[item.label];

            return (
              <a key={item.href} href={item.href} {...(item.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}>
                {Icon ? <Icon aria-hidden="true" /> : null}
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
