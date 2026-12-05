export const FACULTIES = ["litere", "reale", "drept", "arte"] as const;
export type Faculty = (typeof FACULTIES)[number];

export function isFaculty(value: string): value is Faculty {
  return (FACULTIES as readonly string[]).includes(value);
}
