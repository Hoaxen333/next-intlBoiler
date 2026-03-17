import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";

export default function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return <PageContent />;
}

function PageContent() {
  const t = useTranslations("HomePage");

  return (
    <div className="flex min-h-svh p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div className="flex items-center justify-between">
          <h1 className="font-medium">{t("title")}</h1>
          <LanguageSwitcher />
        </div>
        <div>
          <p>{t("description")}</p>
          <p>{t("buttonInfo")}</p>
          <Button className="mt-2">{t("button")}</Button>
        </div>
        <div className="font-mono text-xs text-muted-foreground">
          {t("themeHint", { key: "d" })}
        </div>
      </div>
    </div>
  );
}
