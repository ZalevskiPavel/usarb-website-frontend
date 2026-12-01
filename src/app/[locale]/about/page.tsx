import Breadcrumbs from "@/components/Breadcrumbs";
import Container from "@/components/Container";
import DocLayout from "@/components/DocLayout";
import FeatureCards from "@/components/FeatureCards";
import Partners from "@/components/Partners";
import SectionHeader from "@/components/SectionHeader";
import Stats from "@/components/Stats";
import { useTranslations } from "next-intl";

export default function About() {
  const t = useTranslations("About");
  const st = useTranslations("Stats");
  const dt = useTranslations("Doc");

  const items = (["vision", "creators", "mission"] as const).map((key) => ({
    // image: `/images/about/${key}.jpg`,
    image: `https://placehold.co/405x545.png`,
    alt: t(`${key}.alt`),
    title: t(`${key}.title`),
    description: t(`${key}.text`),
  }));

  const statsItems = (["students", "years", "programs"] as const).map((key) => ({
    value: st(`${key}.value`),
    label: st(`${key}.label`),
    description: st(`${key}.text`),
  }));

  return (
    <Container>
      <Breadcrumbs />
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />
      <FeatureCards items={items} />
      <Partners />
      <Stats items={statsItems} />
      <DocLayout
        eyebrow={dt("date")}
        title={dt("title")}
        subtitle={dt("subtitle")}
        tocTitle={dt("toc")}
        sections={[
          {
            id: "history",
            title: dt("history.title"),
            content: (
              <>
                <p>{dt("history.p1")}</p>
                <p>{dt("history.p2")}</p>
              </>
            ),
          },
          {
            id: "mission",
            title: dt("mission.title"),
            content: <p>{dt("mission.p1")}</p>,
          },
        ]}
      />
    </Container>
  )
}
