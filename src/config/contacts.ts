export const address = "str. Pușkin 38, Bălți, MD-3100, Moldova";

export const mapSrc =
  "https://www.google.com/maps?q=" + encodeURIComponent(address) + "&output=embed";

export type Contact = {
  id: string;
  phones: string[];
  emails: string[];
  hours?: string;
};

export type AntiHarassment = {
  id: string;
  email: string;
}

export const contacts: Contact[] = [
  {
    id: "rectorate",
    phones: ["+373 231 52430"],
    emails: ["info@usarb.md"],
    hours: "Luni–Vineri, 08:00–17:00, Sâmbătă, 09:00–14:00",
  },
  {
    id: "admissions",
    phones: ["+373 67749334", "+373 67433306", "+373 67372414"],
    emails: ["admitere@usarb.md"],
    hours: "Luni–Vineri, 08:00–17:00; Sâmbătă, 09:00–14:00",
  },
];

export const dataProtection: AntiHarassment[] = [
  {
    id: "harassment",
    email: "respect@usarb.md"
  },
  {
    id: "dataProtection",
    email: "serviciu.juridic@usarb.md"
  }
];
