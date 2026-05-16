export type AreaEntry = {
  id: "ble" | "health-games" | "ecommerce" | "heavy-data" | "edhealth" | "foodie";
  tags: readonly string[];
};

export const AREAS: readonly AreaEntry[] = [
  { id: "ble", tags: ["Flutter", "Next.js", "React", "BLE"] },
  { id: "health-games", tags: ["Flutter", "Firebase", "Maps"] },
  { id: "ecommerce", tags: ["Flutter", "Next.js", "Shopify"] },
  { id: "heavy-data", tags: ["Next.js", "Node.js", "Drizzle", "Claude Code"] },
  { id: "edhealth", tags: ["Flutter", "Dart", "Firebase"] },
  { id: "foodie", tags: ["Flutter", "Dart", "Riverpod"] },
];
