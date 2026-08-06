import neo4j, { type Integer } from "neo4j-driver";
import { readQuery } from "@/lib/db";
import type { Career, Roadmap, Skill } from "@/types/graph";

const careerListQuery = `
  MATCH (c:Career)
  OPTIONAL MATCH (c)-[:REQUIRES]->(s:Skill)
  OPTIONAL MATCH (p:Project)-[:TARGETS]->(c)
  RETURN c.id AS id, c.title AS title, c.description AS description,
         count(DISTINCT s) AS skillCount, count(DISTINCT p) AS projectCount
  ORDER BY title`;

/** Returns careers with direct graph-derived counts. */
export async function getCareers(): Promise<Career[]> {
  const rows = await readQuery<Career & { skillCount: Integer; projectCount: Integer }>(careerListQuery);
  return rows.filter((row) => Boolean(row.id)).map((row) => ({
    id: row.id, title: row.title, description: row.description,
    skillCount: neo4j.integer.toNumber(row.skillCount), projectCount: neo4j.integer.toNumber(row.projectCount),
  }));
}

export async function getCareer(id: string) {
  const rows = await readQuery<{ career: Career }>(`MATCH (c:Career {id: $id}) RETURN c { .id, .title, .description } AS career`, { id });
  return rows[0]?.career ?? null;
}

export async function getSkills() { const rows = await readQuery<{ skill: Skill }>(`MATCH (s:Skill) RETURN s { .id, .name, .description, .difficulty } AS skill ORDER BY s.name`); return rows.map((r) => r.skill); }
export async function getSkill(id: string) { const rows = await readQuery<{ skill: Skill }>(`MATCH (s:Skill {id: $id}) RETURN s { .id, .name, .description, .difficulty } AS skill`, { id }); return rows[0]?.skill ?? null; }

/** Multi-hop roadmap: career ← required skill ← prerequisite skill → project. */
export async function getRoadmap(careerId: string): Promise<Roadmap | null> {
  const rows = await readQuery<{ career: Career; skills: Skill[]; prerequisites: { source: string; target: string }[]; projects: Roadmap["projects"] }>(`
    MATCH (c:Career {id: $careerId})
    OPTIONAL MATCH (c)-[:REQUIRES]->(required:Skill)
    OPTIONAL MATCH path=(prerequisite:Skill)-[:PREREQUISITE_FOR*0..]->(required)
    OPTIONAL MATCH (prerequisite)-[:USED_IN]->(p:Project)
    RETURN c { .id, .title, .description } AS career,
      collect(DISTINCT prerequisite { .id, .name, .description, .difficulty }) AS skills,
      collect(DISTINCT CASE WHEN size(relationships(path)) > 0 THEN { source: startNode(relationships(path)[0]).id, target: endNode(relationships(path)[0]).id } END) AS prerequisites,
      collect(DISTINCT p { .id, .title, .level }) AS projects`, { careerId });
  const row = rows[0];
  if (!row) return null;
  return { ...row, skills: row.skills.filter(Boolean), prerequisites: row.prerequisites.filter(Boolean), projects: row.projects.filter(Boolean) };
}

export async function searchGraph(term: string) {
  const rows = await readQuery<{ type: string; item: Record<string, string> }>(`
    MATCH (n) WHERE (n:Career OR n:Skill OR n:Technology OR n:Project)
    AND toLower(coalesce(n.name, n.title, "")) CONTAINS toLower($term)
    RETURN labels(n)[0] AS type, n { .id, .name, .title, .description, .difficulty, .level } AS item
    LIMIT 20`, { term });
  return rows;
}

export async function getCareerTechnologies(careerId: string) {
  const rows = await readQuery<{ technology: { id: string; name: string } }>(`
    MATCH (:Career {id: $careerId})-[:REQUIRES]->(:Skill)-[:USES]->(t:Technology)
    RETURN DISTINCT t { .id, .name } AS technology ORDER BY technology.name`, { careerId });
  return rows.map((r) => r.technology);
}

/** Projects using a skill, plus recursive prerequisites, for a skill detail endpoint. */
export async function getSkillConnections(skillId: string) {
  return readQuery<{ projects: { id: string; title: string; level: string }[]; prerequisites: Skill[] }>(`
    MATCH (s:Skill {id: $skillId})
    OPTIONAL MATCH (s)-[:USED_IN]->(p:Project)
    OPTIONAL MATCH (pre:Skill)-[:PREREQUISITE_FOR*1..]->(s)
    RETURN collect(DISTINCT p { .id, .title, .level }) AS projects,
           collect(DISTINCT pre { .id, .name, .description, .difficulty }) AS prerequisites`, { skillId });
}
