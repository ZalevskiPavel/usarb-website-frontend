import { cn } from "@/lib/utils";

export default function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "container mx-auto px-4 md:px-6 xl:px-8 2xl:max-w-[1400px]",
        className,
      )}
      {...props}
    />
  );
}
