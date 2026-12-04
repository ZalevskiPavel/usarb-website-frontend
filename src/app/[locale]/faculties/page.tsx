import AccordionGallery from "@/components/AccordionGallery";
import Breadcrumbs from "@/components/Breadcrumbs";
import Container from "@/components/Container";
import FeatureCards from "@/components/FeatureCards";
import SectionHeader from "@/components/SectionHeader";
import { useTranslations } from "next-intl";



export default function Faculties() {
  const t = useTranslations("Faculties");


  const items = [
    { image: 'https://picsum.photos/id/1015/900/1200', label: 'Canyon', link: '/about' },
  { image: 'https://picsum.photos/id/1018/900/1200', label: 'Ridgeline', link: '/about' },
  { image: 'https://picsum.photos/id/1039/900/1200', label: 'Falls', link: '/about' },
  { image: 'https://picsum.photos/id/1043/900/1200', label: 'Harbour', link: '/about' },
  ];



  return (
    <div>
      <Container>
        <Breadcrumbs />
        <SectionHeader title={t("title")} subtitle={t("subtitle")} />
        <AccordionGallery
          items={items}
          defaultIndex={2}
          expandRatio={0.52}
          trigger="hover"
          accentColor="#ffffff"
          overlayColor="#060010"
          textColor="#ffffff"
          grayscale
          showLabels
          duration={0.6}
          ease="expo.out"
          parallax={0.5}
          tilt={8}
          stagger={0.06}
          height={460}
          gap={10}
          radius={16}
          orientation="horizontal"
        />

      </Container>
    </div>
  );
}
