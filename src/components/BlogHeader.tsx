type Props = {
  title: string;
  description: string;
  categories: { id: string; title: string }[];
};

export function BlogHeader({ title, description, categories }: Props) {
  return (
    <header className="mb-12">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{description}</p>
    </header>
  );
}