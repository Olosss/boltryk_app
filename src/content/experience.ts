export type ExperienceRole = {
  id: "senior" | "cross-platform" | "native";
  tags: readonly string[];
};

export const EXPERIENCE: readonly ExperienceRole[] = [
  { id: "senior", tags: ["Next.js", "React", "Node.js", "TypeScript", "Postgres"] },
  { id: "cross-platform", tags: ["Flutter", "Dart", "BLE", "Firebase"] },
  { id: "native", tags: ["Swift", "Kotlin", "iOS", "Android"] },
];
