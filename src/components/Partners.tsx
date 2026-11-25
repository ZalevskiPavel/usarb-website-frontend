import { Marquee } from "./ui/marquee";
import { partners } from "@/config/partners";

const half = Math.ceil(partners.length / 2);
const firstRow = partners.slice(0, half);
const secondRow = partners.slice(half);

interface PartnerItemProps {
  id: number;
  name: string;
  logo: string;
  href?: string;
}

const PartnerItem = ({ name, logo, href }: PartnerItemProps) => {
  const content = (
    <span className="flex h-12 items-center justify-center px-1.5 sm:h-16 sm:px-2">
      <img
        src={logo}
        alt={name}
        draggable={false}
        decoding="async"
        className="relative h-full w-auto max-w-[180px] transform-gpu object-contain transition-transform duration-300 ease-out hover:z-10 hover:scale-110 sm:max-w-[240px]"
      />
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={name}
        title={name}
        className="shrink-0 cursor-pointer"
      >
        {content}
      </a>
    );
  }

  return (
    <div title={name} className="shrink-0">
      {content}
    </div>
  );
};

export default function Partners() {
  const marqueeClass = "p-1 [--duration:25s] [--gap:0.5rem] sm:[--gap:1rem]";

  return (
    <div className="relative flex w-full flex-col items-center justify-center gap-0 overflow-hidden py-4 sm:gap-1">
      <Marquee pauseOnHover className={marqueeClass}>
        {firstRow.map((partner) => (
          <PartnerItem key={partner.id ?? partner.name} {...partner} />
        ))}
      </Marquee>

      <Marquee reverse pauseOnHover className={marqueeClass}>
        {secondRow.map((partner) => (
          <PartnerItem key={partner.id ?? partner.name} {...partner} />
        ))}
      </Marquee>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/12 bg-gradient-to-r from-background sm:w-1/5" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/12 bg-gradient-to-l from-background sm:w-1/5" />
    </div>
  );
}
