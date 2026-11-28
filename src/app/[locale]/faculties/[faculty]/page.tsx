import { useTranslations } from "next-intl";

export default async function Faculty({
  params
}: { params: Promise<{ locale: string, faculty: string }> }) {
  const { faculty } = await params;

  // const t = useTranslations("Faculties");

  return (
    <div>
      Faculty {faculty}
    </div>
  );
}
