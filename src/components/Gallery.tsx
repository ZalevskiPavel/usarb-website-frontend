import { useTranslations } from "next-intl"
import SectionTitle from "./SectionTitle"
import { BlurFade } from "./ui/blur-fade"
import { images } from "@/config/galery";

export default function Gallery() {
  const t = useTranslations("Gallery");

  return (
    <section id="photos" className="flex flex-col gap-8 py-8">
      <SectionTitle
        index={1}
        description={t("description")}
        actionHref="/events"
        actionLabel={t("viewAll")}
      >{t("title")}</SectionTitle>

      <div className="columns-2 gap-4 sm:columns-3 lg:columns-4">
        {images.map((imageUrl, idx) => (
          <BlurFade key={imageUrl} delay={0.25 + idx * 0.05} inView>
            <img
              className="mb-4 w-full rounded-lg object-cover"
              src={imageUrl}
              alt={`Random stock image ${idx + 1}`}
            />
          </BlurFade>
        ))}
      </div>
    </section>
  )
}
