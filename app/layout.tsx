import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/profile";
import { shareMetadata } from "@/lib/share";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.role}`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  ...shareMetadata({
    title: `${siteConfig.name} | ${siteConfig.role}`,
    description: siteConfig.description,
    path: "/",
    image: "home"
  })
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08090f",
  colorScheme: "dark"
};

type RootLayoutProps = {
  children: ReactNode;
};

const chooseLocale = `(() => {
  const supported = lang => lang === 'en' || lang === 'es';
  let saved;
  try { saved = localStorage.getItem('abel-locale'); } catch {}
  document.documentElement.lang = supported(saved) ? saved :
    navigator.languages.map(tag => tag.slice(0, 2)).find(supported) || 'en';
})();`;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <head>
        <script id="choose-locale" dangerouslySetInnerHTML={{ __html: chooseLocale }} />
        <style>{`html[lang="en"] [data-locale="es"], html[lang="es"] [data-locale="en"],
          .proposal [hidden] { display: none; }`}</style>
      </head>
      <body>
        {children}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.analyticsId}`} />
        <script id="google-analytics" dangerouslySetInnerHTML={{ __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${siteConfig.analyticsId}');
        ` }} />
      </body>
    </html>
  );
}
