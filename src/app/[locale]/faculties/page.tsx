import AccordionGallery from "@/components/AccordionGallery";
import Breadcrumbs from "@/components/Breadcrumbs";
import Container from "@/components/Container";
import FacultiesSelector from "@/components/faculties/facultiesselector/FacultiesSelector";
import FeatureCards from "@/components/FeatureCards";
import SectionHeader from "@/components/SectionHeader";
import { navigationData } from "@/config/header/nav-bar-config";
import { useTranslations } from "next-intl";

export default function Faculties() {
  const t = useTranslations("Faculties");

  const faculties = navigationData.find((i) => i.id === "faculties")?.children ?? [];
  
  return (
    <div>
      <Container>
        <Breadcrumbs />
        <SectionHeader title={t("title")} subtitle={t("subtitle")} />
        <FacultiesSelector items={faculties} />
      </Container>
    </div>
  );
}
