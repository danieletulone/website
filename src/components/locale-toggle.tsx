"use client";

import { useRouter, usePathname } from "@/i18n/routing";
import { useLocale } from "next-intl";
import { Button } from "@/components/ui/button";
import { Languages } from "lucide-react";

export function LocaleToggle() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const toggleLocale = () => {
    const nextLocale = locale === "en" ? "it" : "en";
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <Button variant="ghost" size="icon" onClick={toggleLocale} title="Toggle language">
      <span className="text-xs font-medium">{locale.toUpperCase()}</span>
      <Languages className="sr-only" />
    </Button>
  );
}
