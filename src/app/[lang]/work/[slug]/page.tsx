import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study/CaseStudy";
import { PageShell } from "@/components/motion/PageShell";
import { dictionaries } from "@/content/dictionaries";
import { getProject, projects } from "@/content/projects";
import { isLocale } from "@/i18n/config";

/**
 * The whole page is the project named in the URL, so there is no shared
 * shell to prefetch across links; a Suspense fallback would only be an
 * empty frame and break the device morph from the home page. Every case
 * study is prerendered (generateStaticParams), so the navigation is
 * still fast.
 */
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!project || !isLocale(lang)) return {};
  const t = dictionaries[lang];
  return {
    title: `${project.name} · ${t.meta.caseTitle}`,
    description: project.pitch[lang],
    alternates: {
      canonical: `/${lang}/work/${slug}`,
      languages: {
        en: `/en/work/${slug}`,
        "sr-Latn": `/sr/work/${slug}`,
        "x-default": `/en/work/${slug}`,
      },
    },
    // Case studies whose copy is still placeholders stay out of search results.
    robots: project.caseStudy.draft ? { index: false, follow: true } : undefined,
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <PageShell>
      <CaseStudy project={project} />
    </PageShell>
  );
}
