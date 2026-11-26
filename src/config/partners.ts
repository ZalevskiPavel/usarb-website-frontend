/* Testing Data Generator */

export type Partner = {
  id: number;
  name: string;
  logo: string;
  href?: string;
};

export const partners: Partner[] = Array.from({ length: 24 }, (_, i) => {
  const isSquare = i % 2 === 1;
  const size = isSquare ? "120x120" : "240x120";

  return {
    id: i + 1,
    name: `Partner ${i + 1}`,
    logo: `https://placehold.co/${size}.png`,
    href: `https://www.draexlmaier.com/md`,
  };
});

