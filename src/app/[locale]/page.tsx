import Galery from "@/components/Galery";
import Partners from "@/components/Partners";
import Container from "@/components/Container";
import Links from "@/components/LinksLine";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <section>
      <Hero
        src="https://placehold.co/1920x1080.png"
        alt={"alt"}
        title={"title"}
        subtitle={"subtitle"}
        height={80}
      />

      <Container className="px-0 md:px-6">
        <Links />
        <Galery />
        <Partners />
      </Container>
    </section>
  );
}
