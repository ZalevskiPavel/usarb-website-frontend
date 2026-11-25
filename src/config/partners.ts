/* Testing Data Generator */

export type Partner = {
  id: number;
  name: string;
  logo: string;
  href?: string;
};

export const partners: Partner[] = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  name: `Partner ${i + 1}`,
  logo: `https://placehold.co/240x120.png`,
  href: `https://www.draexlmaier.com/md`
}));
