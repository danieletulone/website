import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <div className="max-w-5xl mx-auto px-6 flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <h1 className="text-7xl md:text-9xl font-bold tracking-tighter mb-4">
          {t("title")}
        </h1>
        <p className="text-lg text-muted-foreground mb-8">{t("message")}</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("backHome")}
        </Link>
      </div>
    </div>
  );
}
