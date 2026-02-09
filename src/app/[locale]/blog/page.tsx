"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { posts } from "@/data/posts";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const categories = [
  "all",
  "architecture",
  "leadership",
  "claudeCode",
  "devExperience",
  "fullstack",
] as const;

export default function BlogPage() {
  const t = useTranslations("blog");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredPosts =
    activeCategory === "all"
      ? posts
      : posts.filter((p) => p.category === activeCategory);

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

      {/* Categories */}
      <div className="flex flex-wrap gap-2 pb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={cn(
              "px-3 py-1.5 text-sm transition-colors",
              activeCategory === category
                ? "bg-foreground text-background"
                : "bg-secondary text-secondary-foreground hover:bg-accent"
            )}
          >
            {t(`categories.${category}`)}
          </button>
        ))}
      </div>

      {/* Posts */}
      <section className="pb-20">
        <div className="divide-y divide-border">
          {filteredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block py-8 first:pt-0 hover:bg-accent/30 transition-colors -mx-4 px-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs px-2 py-0.5 bg-secondary text-secondary-foreground">
                      {t(`categories.${post.category}`)}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {post.date}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {post.readTime} {t("minRead")}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold mb-2 group-hover:text-foreground transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0 mt-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
