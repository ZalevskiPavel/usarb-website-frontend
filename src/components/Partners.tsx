import { useTranslations } from "next-intl";
import LogoLoop from "./LogoLoop";
import { partners } from "@/config/partners";

const half = Math.ceil(partners.length / 2);

const toLogos = (list: typeof partners) =>
  list.map((p) => ({
    src: p.logo,
    alt: p.name,
    title: p.name,
    href: p.href,
  }));

const firstRow = toLogos(partners.slice(0, half));
const secondRow = toLogos(partners.slice(half));

export default function Partners() {
  const t = useTranslations("Partners");

  return (
    <section className="flex w-full flex-col gap-6 overflow-hidden py-8">
      <h2 className="text-center text-3xl font-semibold text-neutral-900">
        {t("title")}
      </h2>

      <div className="flex w-full flex-col gap-2">
        <LogoLoop
          logos={firstRow}
          direction="left"
          speed={80}
          logoHeight={56}
          gap={32}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutColor="#ffffff"
          ariaLabel={t("title")}
        />
        <LogoLoop
          logos={secondRow}
          direction="right"
          speed={80}
          logoHeight={56}
          gap={32}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutColor="#ffffff"
          ariaLabel={t("title")}
        />
      </div>
    </section>
  );
}
