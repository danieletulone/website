"use client";

import { useTranslations } from "next-intl";
import { Github, Twitter, Linkedin } from "lucide-react";

const socialLinks = [
  {
    href: "https://github.com/danieletulone",
    icon: Github,
    label: "GitHub",
  },
  {
    href: "https://x.com/danieletulone",
    icon: Twitter,
    label: "X / Twitter",
  },
  {
    href: "https://linkedin.com/in/danieletulone",
    icon: Linkedin,
    label: "LinkedIn",
  },
];

export function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 py-8 md:flex-row md:justify-between">
        {/* Copyright */}
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Daniele Tulone. {t("rights")}
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-4">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label={social.label}
            >
              <social.icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        {/* Built with */}
        <p className="text-xs text-muted-foreground">
          {t("built")}
        </p>
      </div>
    </footer>
  );
}
