export interface Author {
  name: string;
  position: string;
  avatar: string;
}

export const authors: Record<string, Author> = {
  mihail: {
    name: "Vnucov Mihail",
    position: "Administrator de sistem",
    avatar: "/images/dillion.png",
  },
  pavel: {
    name: "Zalevski Pavel",
    position: "Senior C++ Developer",
    avatar: "/images/arghya.png",
  },
  maxim: {
    name: "Grecica Maxim",
    position: "Senior Python Developer",
    avatar: "/images/arghya.png",
  }
} as const;

export type AuthorKey = keyof typeof authors;

export function getAuthor(key: AuthorKey): Author {
  return authors[key];
}

export function isValidAuthor(key: string): key is AuthorKey {
  return key in authors;
}