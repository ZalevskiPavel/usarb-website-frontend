import Gallery from "@/components/Gallery";
import Partners from "@/components/Partners";
import Container from "@/components/Container";
import Links from "@/components/LinksLine";
import Hero from "@/components/Hero";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("Home")

  return (
    <section>
      <Hero
        src="/images/hero2.webp"
        alt={"alt"}
        title={t("title")}
        subtitle={t("subtitle")}
        height={80}
      />

      <Container className="px-0 md:px-6">
        <Links />
        <Gallery />
        <Partners />
      </Container>
    </section>
  );
}
