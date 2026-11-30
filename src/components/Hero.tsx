import Image from "next/image";

interface HeroProps {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
}

export default function Hero({ src, alt, title, subtitle }: HeroProps) {
  return (
    <section className="relative w-full min-h-[calc(100svh-var(--header-height,80px))] overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        loading="eager"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      {(title || subtitle) && (
        <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-6xl flex-col gap-3 px-6 pb-12 text-white md:pb-20">
          {title && (
            <h1 className="text-4xl font-semibold md:text-6xl">{title}</h1>
          )}
          {subtitle && (
            <p className="max-w-2xl text-lg text-white/90 md:text-xl">
              {subtitle}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
