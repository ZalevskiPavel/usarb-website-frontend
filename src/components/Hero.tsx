import Image from "next/image";
import type { CSSProperties } from "react";
import Container from "./Container";

interface HeroProps {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  height?: number;
  mobileHeight?: number;
  className?: string;
}

export default function Hero({
  src,
  alt,
  title,
  subtitle,
  height = 70,
  mobileHeight = 60,
  className = "",
}: HeroProps) {
  const style = {
    "--hero-h": height / 100,
    "--hero-h-sm": mobileHeight / 100,
  } as CSSProperties;

  return (
    <section
      style={style}
      className={`relative flex w-full items-center overflow-hidden min-h-[calc((100svh-var(--header-height,80px))*var(--hero-h-sm))] md:min-h-[calc((100svh-var(--header-height,80px))*var(--hero-h))] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        loading="eager"
        className="object-cover"
      />

      {(title || subtitle) && (
        <Container>
          <div className="bg-white relative flex max-w-2xl flex-col gap-3 border-l-4 border-green-900 py-10 pl-4 pr-4 text-green-900 sm:gap-4 sm:pl-6 md:py-12">
            {title && (
              <h1 className="text-3xl font-semibold tracking-tight text-green-900 sm:text-4xl md:text-6xl">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-base leading-7 text-green-900 sm:text-lg md:text-xl">
                {subtitle}
              </p>
            )}
          </div>
        </Container>

      )}
    </section>
  );
}
