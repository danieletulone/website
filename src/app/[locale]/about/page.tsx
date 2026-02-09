import { useTranslations } from "next-intl";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

const skills = [
  {
    category: "Languages",
    items: ["TypeScript", "Python", "Go", "Rust", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Vue", "Tailwind CSS", "React Native"],
  },
  {
    category: "Backend",
    items: ["Node.js", "NestJS", "FastAPI", "GraphQL", "gRPC"],
  },
  {
    category: "Infrastructure",
    items: ["AWS", "Kubernetes", "Terraform", "Docker", "CI/CD"],
  },
  {
    category: "Data",
    items: ["PostgreSQL", "Redis", "Kafka", "ClickHouse", "MongoDB"],
  },
  {
    category: "Practices",
    items: ["System Design", "DDD", "Event Sourcing", "CQRS", "TDD"],
  },
];

const timeline = [
  {
    period: "Now",
    role: "CTO & Software Architect",
    description: "Leading engineering teams, defining technical strategy, and building with AI.",
  },
  {
    period: "Previously",
    role: "Senior Full-Stack Engineer",
    description: "Building scalable web applications and mentoring junior developers.",
  },
  {
    period: "Earlier",
    role: "Full-Stack Developer",
    description: "Shipping features across the stack, from databases to user interfaces.",
  },
];

export default function AboutPage() {
  const t = useTranslations("about");

  return (
    <div className="max-w-5xl mx-auto px-6">
      {/* Header */}
      <section className="py-20 md:py-28">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
          {t("title")}
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          {t("intro")}
        </p>
      </section>

      {/* Background */}
      <section className="py-16 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-lg font-semibold mb-4">{t("background")}</h2>
          </div>
          <div className="md:col-span-2">
            <p className="text-muted-foreground leading-relaxed">
              {t("backgroundText")}
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-lg font-semibold mb-4">Experience</h2>
          </div>
          <div className="md:col-span-2 space-y-8">
            {timeline.map((item) => (
              <div key={item.period} className="flex gap-8">
                <span className="text-sm text-muted-foreground w-24 shrink-0 pt-0.5">
                  {item.period}
                </span>
                <div>
                  <h3 className="font-medium mb-1">{item.role}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-16 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-lg font-semibold mb-4">{t("skills")}</h2>
          </div>
          <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-8">
            {skills.map((skillGroup) => (
              <div key={skillGroup.category}>
                <h3 className="text-sm font-medium mb-3">
                  {skillGroup.category}
                </h3>
                <ul className="space-y-1.5">
                  {skillGroup.items.map((skill) => (
                    <li
                      key={skill}
                      className="text-sm text-muted-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-lg font-semibold mb-4">{t("philosophy")}</h2>
          </div>
          <div className="md:col-span-2">
            <p className="text-muted-foreground leading-relaxed">
              {t("philosophyText")}
            </p>
          </div>
        </div>
      </section>

      {/* Currently */}
      <section className="py-16 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-lg font-semibold mb-4">{t("currently")}</h2>
          </div>
          <div className="md:col-span-2">
            <p className="text-muted-foreground leading-relaxed">
              {t("currentlyText")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
