import { useTranslations } from "next-intl";
import Galery from "@/components/Galery";
import Partners from "@/components/Partners";
import Container from "@/components/Container";

export default function Home() {
  const t = useTranslations("Home");

  return (
    <Container className="px-0 md:px-6">
      <Galery />
      <Partners />
    </Container>
  );
}
