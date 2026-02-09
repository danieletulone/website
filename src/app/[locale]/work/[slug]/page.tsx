import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { projects, getProject } from "@/data/projects";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return <ProjectContent project={project} />;
}

function ProjectContent({
  project,
}: {
  project: NonNullable<ReturnType<typeof getProject>>;
}) {
  const t = useTranslations("work");

  return (
    <div className="max-w-5xl mx-auto px-6">
      {/* Back link */}
      <div className="pt-8">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("title")}
        </Link>
      </div>

      {/* Header */}
      <section className="py-12 md:py-20">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-sm text-muted-foreground">{project.year}</span>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("visitSite")}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("viewSource")}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
          {project.title}
        </h1>
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-1 bg-secondary text-secondary-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* Overview */}
      <section className="py-12 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-lg font-semibold">{t("overview")}</h2>
          </div>
          <div className="md:col-span-2">
            <p className="text-muted-foreground leading-relaxed">
              {project.longDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-12 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-lg font-semibold">{t("techStack")}</h2>
          </div>
          <div className="md:col-span-2">
            <div className="flex flex-wrap gap-3">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 border border-border text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="py-12 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-lg font-semibold">{t("challenges")}</h2>
          </div>
          <div className="md:col-span-2">
            <ul className="space-y-4">
              {project.challenges.map((challenge, i) => (
                <li
                  key={i}
                  className="flex gap-4 text-muted-foreground"
                >
                  <span className="text-foreground font-mono text-sm mt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-relaxed">{challenge}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-lg font-semibold">{t("results")}</h2>
          </div>
          <div className="md:col-span-2">
            <ul className="space-y-4">
              {project.results.map((result, i) => (
                <li
                  key={i}
                  className="flex gap-4 text-muted-foreground"
                >
                  <span className="text-foreground font-mono text-sm mt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-relaxed">{result}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
