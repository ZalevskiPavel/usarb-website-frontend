/* Testing Data Generator */

export type Link = {
  id: number;
  name: string;
  logo: string;
  href?: string;
};

export const links: Link[] = [
  {
    id: 1,
    name: "student_usarb",
    logo: "/images/services/student_usarb.webp",
    href: "https://student.usarb.md/login"
  },
  {
    id: 2,
    name: "quilbot",
    logo: "/images/services/quilbot.webp",
    href: "https://usarb.md/quillbot/"
  },
  {
    id: 3,
    name: "orar",
    logo: "/images/services/orar.webp",
    href: "https://orar-next.usarb.md/"
  },
  {
    id: 4,
    name: "moodle",
    logo: "/images/services/moodle.webp",
    href: "https://elearning.usarb.md/moodle/"
  },
  {
    id: 5,
    name: "lnss",
    logo: "/images/services/lnss.webp",
    href: "https://libruniv.usarb.md/index.php?lang=ro"
  },
  {
    id: 6,
    name: "integritate",
    logo: "/images/services/integritate.webp",
    href: "https://usarb.md/etica-si-integritate-academica/"
  },
  {
    id: 7,
    name: "formarea_continua",
    logo: "/images/services/formarea_continua.webp",
    href: "https://formare.usarb.md/"
  },
  {
    id: 8,
    name: "erasmus",
    logo: "/images/services/erasmus.webp",
    href: "https://libruniv.usarb.md/index.php?lang=ro"
  },
  {
    id: 9,
    name: "biblioteca_stiintifica",
    logo: "/images/services/biblioteca_stiintifica.webp",
    href: "https://libruniv.usarb.md/index.php?lang=ro"
  },
  {
    id: 10,
    name: "achitarea_plati_online",
    logo: "/images/services/achitarea_plati_online.webp",
    href: "https://mpay.gov.md/Services/Service/USB01"
  },
];

// export const links: Link[] = Array.from({ length: 10 }, (_, i) => {
//   const isSquare = i % 2 === 1;
//   const size = isSquare ? "120x120" : "240x120";
//
//   return {
//     id: i + 1,
//     name: `Link ${i + 1}`,
//     logo: `https://placehold.co/${size}.png`,
//     href: `https://www.draexlmaier.com/md`,
//   };
// });

