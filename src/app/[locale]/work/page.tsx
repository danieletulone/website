import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { projects } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
};

export default function WorkPage() {
  const t = useTranslations("work");

  return (
    <div className="max-w-5xl mx-auto px-6">
      {/* Header */}
      <section className="py-20 md:py-28">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
          {t("title")}
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          {t("subtitle")}
        </p>
      </section>

      {/* Projects Grid */}
      <section className="pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group block border border-border p-6 hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-sm text-muted-foreground">
                  {project.year}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
              <h2 className="text-xl font-semibold mb-3 group-hover:text-foreground transition-colors">
                {project.title}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 bg-secondary text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
