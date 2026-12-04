import Image from "next/image";
import type { CSSProperties } from "react";

interface HeroProps {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  /** Высота на десктопе (md и выше), % от видимой области под хедером. По умолчанию 70. */
  height?: number;
  /** Высота на мобильных, % от видимой области под хедером. По умолчанию 60. */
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

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/10 md:bg-gradient-to-r md:from-black/70 md:via-black/40 md:to-transparent" />

      {(title || subtitle) && (
        <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 md:py-12">
          <div className="flex max-w-xl flex-col gap-3 border-l-2 border-white pl-4 text-white sm:gap-4 sm:pl-6">
            {title && (
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-6xl">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-base leading-7 text-white/90 sm:text-lg md:text-xl">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
