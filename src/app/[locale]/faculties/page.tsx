import AccordionGallery from "@/components/AccordionGallery";
import Breadcrumbs from "@/components/Breadcrumbs";
import Container from "@/components/Container";
import FeatureCards from "@/components/FeatureCards";
import SectionHeader from "@/components/SectionHeader";
import { useTranslations } from "next-intl";

export default function Faculties() {
  const t = useTranslations("Faculties");

  return (
    <div>
      <Container>
        <Breadcrumbs />
        <SectionHeader title={t("title")} subtitle={t("subtitle")} />
        
      </Container>
    </div>
  );
}
