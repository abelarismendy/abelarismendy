import type { Metadata } from "next";
import { CaseStudy } from "@/components/site/case-study";
import { caseSlugs, getCaseStudy, type CaseSlug } from "@/lib/case-studies";
import { shareMetadata } from "@/lib/share";

type CasePageProps = { params: Promise<{ slug: CaseSlug }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { indexable, en: study } = getCaseStudy(slug);
  const title = `${study.company}: ${study.title}`;

  return {
    title,
    description: study.intro,
    robots: indexable ? undefined : { index: false, follow: false },
    ...shareMetadata({ title, description: study.intro, path: `/work/${slug}/`, image: slug, type: "article" })
  };
}

export default async function CasePage({ params }: CasePageProps) {
  return <CaseStudy slug={(await params).slug} />;
}
