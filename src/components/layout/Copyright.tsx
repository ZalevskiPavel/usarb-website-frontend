import { useTranslations } from "next-intl"

export default function Copyright() {
  const t = useTranslations("Footer");

  return (
    <div className="container">
      <p className="text-center text-sm text-muted-foreground">
        {t("rights", { year: new Date().getFullYear() })}
      </p>
    </div>
  )
}
