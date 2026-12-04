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

  const items = (["vision", "creators", "mission"] as const).map((key, index) => ({
    image: `/images/about/${key}.webp`,
    //image: `https://placehold.co/405x545.png`,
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
            id: "about",
            title: dt("about.title"),
            content: <p>{dt("about.p1")}</p>,
          },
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
          {
            id: "message",
            title: dt("message.title"),
            content: (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <h1>{dt("message.h1")}</h1>
                <p>{dt("message.p1")}</p>
                <p>{dt("message.p2")}</p>
                <p>{dt("message.p3")}</p>
                <p>{dt("message.p4")}</p>
                <p>{dt("message.p5")}</p>
                <p>{dt("message.p6")}</p>
                <img
                  src="/images/about/rector.webp"
                  alt="rector"
                  style={{ maxHeight: "600px", height: "auto", display: "block", alignSelf: "center" }}
                />
                <p style={{ alignSelf: "end" }}>{dt("message.function")}</p>
                <p style={{ alignSelf: "end" }}>{dt("message.name")}</p>
              </div>
            ),
          },
          {
            id: "cisd",
            title: dt("cisd.title"),
            content: (
              <>
                <p>{dt("cisd.p1")}</p>
                <p>{dt("cisd.p2")}</p>
                <p>{dt("cisd.p3")}</p>
                <p>{dt("cisd.p4")}</p>
                <p>{dt("cisd.p5")}</p>
                <p>{dt("cisd.p6")}</p>
                <p>{dt("cisd.p7")}</p>
                <p>{dt("cisd.p8")}</p>
                <p>{dt("cisd.p9")}</p>
                <p>{dt("cisd.p10")}</p>
                <p>{dt("cisd.p11")}</p>
                <h1>{dt("cisd.p12")}</h1>
                <p>{dt("cisd.p13")}</p>
                <p>{dt("cisd.p14")}</p>
                <p>{dt("cisd.p15")}</p>
                <p>{dt("cisd.p16")}</p>
                <p>{dt("cisd.p17")}</p>
                <p>{dt("cisd.p18")}</p>
                <h2>{dt("cisd.p19")}</h2>
                <p>{dt("cisd.p20")}</p>
                <p>{dt("cisd.p21")}</p>
                <p>{dt("cisd.p22")}</p>
                <p>{dt("cisd.p23")}</p>
                <p>{dt("cisd.p24")}</p>
                <p>{dt("cisd.p25")}</p>
              </>
            )
          }
        ]}
      />
    </Container>
  )
}
