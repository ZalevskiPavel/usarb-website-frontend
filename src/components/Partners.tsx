import { useTranslations } from "next-intl";
import LogoSection from "./LogoSection";
import { partners } from "@/config/partners";

export default function Partners() {
  const t = useTranslations("Partners");
  return <LogoSection index={2} description={t("description")} items={partners} title={t("title")} rows={2} />;
}
