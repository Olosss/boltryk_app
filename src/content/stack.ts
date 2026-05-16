export type StackEntry = {
  glyph: string;
  name: string;
  category: string;
};

export const STACK: readonly StackEntry[] = [
  { glyph: "TS", name: "TypeScript", category: "Language" },
  { glyph: "R", name: "React", category: "UI" },
  { glyph: "N", name: "Next.js", category: "Framework" },
  { glyph: "fl", name: "Flutter", category: "Mobile" },
  { glyph: "~", name: "Node.js", category: "Runtime" },
  { glyph: "d", name: "Dart", category: "Language" },
  { glyph: "sw", name: "Swift", category: "Mobile" },
  { glyph: "kt", name: "Kotlin", category: "Mobile" },
  { glyph: "tw", name: "Tailwind CSS", category: "Styling" },
  { glyph: "pg", name: "Postgres", category: "Database" },
  { glyph: "dk", name: "Docker", category: "Infra" },
  { glyph: "gh", name: "GitHub", category: "DevOps" },
  { glyph: "ga", name: "GitHub Actions", category: "CI/CD" },
  { glyph: "gc", name: "GCP", category: "Cloud" },
  { glyph: "fb", name: "Firebase", category: "BaaS" },
  { glyph: "pw", name: "Playwright", category: "Testing" },
  { glyph: "a$", name: "Auth.js", category: "Auth" },
  { glyph: "fi", name: "Figma", category: "Design" },
  { glyph: "s!", name: "Sentry", category: "Monitoring" },
  { glyph: "cc", name: "Claude Code", category: "AI" },
  { glyph: "ai", name: "OpenAI / Codex", category: "AI" },
  { glyph: "ble", name: "BLE", category: "Protocol" },
  { glyph: "hu", name: "Hero UI", category: "UI" },
  { glyph: "sh", name: "Shorebird", category: "Mobile" },
  { glyph: "J", name: "Jira", category: "Tools" },
];
