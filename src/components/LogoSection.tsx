import LogoLoop from "./LogoLoop";
import SectionTitle from "./SectionTitle";

export interface LogoSectionItem {
  logo: string;
  name: string;
  href?: string;
}

interface LogoSectionProps {
  items: LogoSectionItem[];
  title?: string;
  ariaLabel?: string;
  rows?: 1 | 2;
  speed?: number;
  logoHeight?: number;
  gap?: number;
  className?: string;
  index?: number;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
}

const toLogos = (list: LogoSectionItem[]) =>
  list.map((p) => ({
    src: p.logo,
    alt: p.name,
    title: p.name,
    href: p.href,
  }));

export default function LogoSection({
  items,
  title,
  ariaLabel,
  rows = 1,
  speed = 80,
  logoHeight = 56,
  gap = 32,
  className = "",
  index,
  description,
  actionHref,
  actionLabel,
}: LogoSectionProps) {
  const label = ariaLabel ?? title ?? "";

  const half = Math.ceil(items.length / 2);
  const lines =
    rows === 2 ? [items.slice(0, half), items.slice(half)] : [items];

  return (
    <section
      className={`flex w-full flex-col gap-6 overflow-hidden py-8 ${className}`}
    >
      {title && <SectionTitle 
        index={index}
        description={description}
        actionHref={actionHref}
        actionLabel={actionLabel}
      >
        {title}
      </SectionTitle>}

      <div className="flex w-full flex-col gap-2">
        {lines.map((line, i) => (
          <LogoLoop
            key={i}
            logos={toLogos(line)}
            direction={i % 2 === 0 ? "left" : "right"}
            speed={speed}
            logoHeight={logoHeight}
            gap={gap}
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutColor="#ffffff"
            ariaLabel={label}
          />
        ))}
      </div>
    </section>
  );
}
