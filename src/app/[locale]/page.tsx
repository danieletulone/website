import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { getFeaturedProjects } from "@/data/projects";
import { getFeaturedPosts } from "@/data/posts";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function HomePage() {
  const t = useTranslations("home");
  const featuredProjects = getFeaturedProjects();
  const featuredPosts = getFeaturedPosts();

  return (
    <div className="max-w-5xl mx-auto px-6">
      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            {t("greeting")}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-medium">
            {t("role")}
          </p>
          <p className="text-muted-foreground max-w-2xl leading-relaxed">
            {t("description")}
          </p>
          <div className="flex gap-4 pt-4">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              {t("viewProject")}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 border border-border px-6 py-3 text-sm font-medium hover:bg-accent transition-colors"
            >
              {t("readMore")}
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-16 border-t border-border">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-bold tracking-tight">
            {t("featuredWork")}
          </h2>
          <Link
            href="/work"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
          >
            {t("viewAll")}
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project) => (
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
              <h3 className="text-lg font-semibold mb-2 group-hover:text-foreground transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((tag) => (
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

      {/* Latest Posts */}
      <section className="py-16 border-t border-border">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-bold tracking-tight">
            {t("latestPosts")}
          </h2>
          <Link
            href="/blog"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
          >
            {t("viewAll")}
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="space-y-0 divide-y divide-border">
          {featuredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block py-6 first:pt-0 last:pb-0 hover:bg-accent/30 transition-colors -mx-4 px-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold mb-1 group-hover:text-foreground transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-1">
                    {post.excerpt}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground shrink-0">
                  <span>{post.readTime} min</span>
                  <ArrowUpRight className="h-4 w-4 group-hover:text-foreground transition-colors" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
