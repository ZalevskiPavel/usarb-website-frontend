/* Testing Data Generator */

export type Partner = {
  id: number;
  name: string;
  logo: string;
  href?: string;
};

export const partners: Partner[] = [
  { id: 1, name: "1", logo: "/images/partners/1.png" },
  { id: 2, name: "2", logo: "/images/partners/2.webp" },
  { id: 3, name: "3", logo: "/images/partners/3.png" },
  { id: 4, name: "4", logo: "/images/partners/4.png" },
  { id: 5, name: "5", logo: "/images/partners/5.png" },
  { id: 6, name: "6", logo: "/images/partners/6.webp" },
  { id: 7, name: "7", logo: "/images/partners/7.png" },
  { id: 8, name: "8", logo: "/images/partners/8.png" },
  { id: 9, name: "9", logo: "/images/partners/9.png" },
  { id: 10, name: "10", logo: "/images/partners/10.png" },
  { id: 11, name: "11", logo: "/images/partners/11.png" },
  { id: 12, name: "12", logo: "/images/partners/12.png" },
  { id: 13, name: "13", logo: "/images/partners/13.webp" },
  { id: 14, name: "14", logo: "/images/partners/14.png" },
  { id: 15, name: "15", logo: "/images/partners/15.png" },
  { id: 16, name: "16", logo: "/images/partners/16.png" },
  { id: 17, name: "17", logo: "/images/partners/17.webp" },
  { id: 18, name: "18", logo: "/images/partners/18.png" },
  { id: 19, name: "19", logo: "/images/partners/19.png" },
  { id: 20, name: "20", logo: "/images/partners/20.png" },
  { id: 21, name: "21", logo: "/images/partners/21.webp" },
  { id: 22, name: "22", logo: "/images/partners/22.png" },
  { id: 23, name: "23", logo: "/images/partners/23.png" },
  { id: 24, name: "24", logo: "/images/partners/24.png" },
  { id: 25, name: "25", logo: "/images/partners/25.webp" },
  { id: 26, name: "26", logo: "/images/partners/26.png" },
  { id: 27, name: "27", logo: "/images/partners/27.png" },
  { id: 28, name: "28", logo: "/images/partners/28.png" },
  { id: 29, name: "29", logo: "/images/partners/29.webp" },
  { id: 30, name: "30", logo: "/images/partners/30.png" },
  { id: 31, name: "31", logo: "/images/partners/31.png" },
];

// export const partners: Partner[] = Array.from({ length: 24 }, (_, i) => {
//   const isSquare = i % 2 === 1;
//   const size = isSquare ? "120x120" : "240x120";
//
//   return {
//     id: i + 1,
//     name: `Partner ${i + 1}`,
//     logo: `https://placehold.co/${size}.png`,
//     href: `https://www.draexlmaier.com/md`,
//   };
// });

