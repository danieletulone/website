"use client";

import { useTranslations } from "next-intl";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";
import type { FormEvent } from "react";

export default function ContactPage() {
  const t = useTranslations("contact");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // Form submission logic would go here
  }

  const socials = [
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com/danieletulone",
    },
    {
      name: "X / Twitter",
      icon: Twitter,
      url: "https://x.com/danieletulone",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com/in/danieletulone",
    },
    {
      name: "Email",
      icon: Mail,
      url: "mailto:hello@danieletulone.com",
    },
  ];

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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 pb-20">
        {/* Contact Form */}
        <section>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium mb-2"
              >
                {t("name")}
              </label>
              <input
                id="name"
                type="text"
                placeholder={t("namePlaceholder")}
                className="w-full px-4 py-3 bg-transparent border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-colors"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-2"
              >
                {t("email")}
              </label>
              <input
                id="email"
                type="email"
                placeholder={t("emailPlaceholder")}
                className="w-full px-4 py-3 bg-transparent border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-colors"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium mb-2"
              >
                {t("message")}
              </label>
              <textarea
                id="message"
                rows={6}
                placeholder={t("messagePlaceholder")}
                className="w-full px-4 py-3 bg-transparent border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity w-full"
            >
              {t("send")}
            </button>
          </form>
        </section>

        {/* Socials */}
        <section>
          <h2 className="text-lg font-semibold mb-6">{t("socials")}</h2>
          <div className="space-y-4">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 py-4 border-b border-border text-muted-foreground hover:text-foreground transition-colors group"
              >
                <social.icon className="h-5 w-5" />
                <span className="text-sm font-medium">{social.name}</span>
                <span className="ml-auto text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  &rarr;
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
