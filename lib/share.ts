import type { Metadata } from "next";
import { siteConfig } from "@/lib/profile";

type ShareOptions = {
  title: string;
  description: string;
  path: string;
  /** File name in public/og, without extension. See scripts/og/render.sh. */
  image: string;
  type?: "website" | "article";
};

export function shareMetadata({
  title,
  description,
  path,
  image,
  type = "website"
}: ShareOptions): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  const images = [{ url: `/og/${image}.png`, width: 1200, height: 630, alt: title }];

  return {
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: siteConfig.name, locale: "en_US", type, images },
    twitter: { card: "summary_large_image", title, description, images }
  };
}
