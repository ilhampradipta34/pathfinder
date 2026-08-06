export type Difficulty = "Beginner" | "Intermediate" | "Advanced";
export interface Skill { id: string; name: string; description: string; difficulty: Difficulty }
export interface Career { id: string; title: string; description: string; skillCount?: number; projectCount?: number }
export interface Project { id: string; title: string; level: Difficulty }
export interface Technology { id: string; name: string }
export interface Roadmap { career: Career; skills: Skill[]; prerequisites: { source: string; target: string }[]; projects: Project[] }
