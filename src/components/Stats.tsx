import { BlurFade } from "@/components/ui/blur-fade";

export interface StatItem {
  value: string;
  label: string;
  description: string;
}

interface StatsProps {
  items: StatItem[];
  className?: string;
}

export default function Stats({ items, className = "" }: StatsProps) {
  return (
    <div className={`grid w-full grid-cols-3 gap-3 sm:gap-6 lg:gap-10 ${className}`}>
      {items.map((item, i) => (
        <BlurFade key={item.label} delay={0.1 * i} inView>
          <div className="min-w-0">
            <p className="text-3xl font-medium leading-none tracking-tight text-neutral-900 sm:text-5xl md:text-6xl lg:text-7xl">
              {item.value}
            </p>
            <h3 className="mt-3 break-words text-xs font-medium text-neutral-900 sm:mt-5 sm:text-base">
              {item.label}
            </h3>
            <p className="mt-2 max-w-sm break-words text-xs leading-5 text-neutral-500 sm:mt-3 sm:text-base sm:leading-7">
              {item.description}
            </p>
          </div>
        </BlurFade>
      ))}
    </div>
  );
}
