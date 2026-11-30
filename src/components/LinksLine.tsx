import { links } from "@/config/links";
import LogoLoop from "./LogoLoop";

const toLogos = (list: typeof links) =>
  list.map((p) => ({
    src: p.logo,
    alt: p.name,
    title: p.name,
    href: p.href,
  }));

const firstRow = toLogos(links);

export default function Links() {
  return (
    <div className="flex w-full flex-col gap-2 overflow-hidden py-4">
      <LogoLoop
        logos={firstRow}
        direction="right"
        speed={80}
        logoHeight={56}
        gap={32}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        fadeOutColor="#ffffff"
        ariaLabel="Partners"
      />
    </div>
  );
}
