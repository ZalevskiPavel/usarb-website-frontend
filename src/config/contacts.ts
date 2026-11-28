export const address = "str. Pușkin 38, Bălți, MD-3100, Moldova";

export const mapSrc =
  "https://www.google.com/maps?q=" + encodeURIComponent(address) + "&output=embed";

export type Contact = {
  id: string;
  phones: string[];
  emails: string[];
  hours?: string;
};

export const contacts: Contact[] = [
  {
    id: "rectorate",
    phones: ["+373 231 00000"],
    emails: ["info@usarb.md"],
    hours: "Luni–Vineri, 08:00–17:00",
  },
  {
    id: "admissions",
    phones: ["+373 231 00001", "+373 231 00002"],
    emails: ["admitere@usarb.md"],
  },
];
