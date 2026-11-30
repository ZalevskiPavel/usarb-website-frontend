import Image from "next/image";

export interface FeatureCardItem {
  image: string;
  alt: string;
  title: string;
  description: string;
}

interface FeatureCardsProps {
  items: FeatureCardItem[];
  className?: string;
}

export default function FeatureCards({ items, className = "" }: FeatureCardsProps) {
  return (
    <div className={`grid w-full grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10 ${className}`}>
      {items.map((item) => (
        <article
          key={item.title}
          className="flex flex-row items-center gap-5 sm:gap-8 lg:flex-col lg:items-stretch lg:gap-0"
        >
          <div className="relative aspect-[3/4] w-32 shrink-0 overflow-hidden rounded-md sm:w-48 md:w-56 lg:w-full">
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 224px, (min-width: 640px) 192px, 128px"
              className="object-cover"
            />
          </div>

          <div className="min-w-0 flex-1 text-left">
            <h3 className="text-lg font-medium text-neutral-900 sm:text-xl lg:mt-6">
              {item.title}
            </h3>
            <p className="mt-2 text-base leading-7 text-neutral-500 sm:mt-4">
              {item.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
