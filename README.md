# Pathfinder — Skill Roadmap Explorer

A polished, graph-powered learning-path explorer for software engineering careers. It helps learners move from a target career to its required skills, prerequisite chains, related technologies, and practical projects.

## Why a graph database?

Career planning is a relationship problem: skills unlock other skills, skills are used in projects, projects target careers, and skills use technologies. In CognoDB, traversing this connected model is direct and expressive—for example, finding every prerequisite for a Backend Developer’s skills or projects reached through several relationships. This is more natural than recursive joins and join tables in a relational model.

## Architecture

```text
Browser → Next.js App Router → API routes → service query layer → Neo4j JavaScript Driver → CognoDB (Bolt)
                                  ↘ React Flow roadmap canvas
```

## Graph data model

```text
(Skill)-[:PREREQUISITE_FOR]->(Skill)
(Skill)-[:USED_IN]->(Project)-[:TARGETS]->(Career)
(Career)-[:REQUIRES]->(Skill)-[:USES]->(Technology)
```

## Setup

1. Create a free CognoDB Cloud instance at [console.cognodb.com](https://console.cognodb.com/signup).
2. Copy `.env.example` to `.env.local` and fill in your Bolt connection details.
3. Install dependencies and seed the graph:

```bash
npm install
npm run seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The seed script creates 40 skills, 6 careers, 20 projects, and 16 technologies.

## Environment variables

| Variable | Description |
| --- | --- |
| `DATABASE_URI` | CognoDB `bolt+s://` connection URI |
| `DATABASE_USERNAME` | CognoDB database user (normally `cognodb`) |
| `DATABASE_PASSWORD` | Generated database password |

Credentials are never hardcoded or committed.

## Main graph queries

- `GET /api/careers` lists careers with graph-derived required-skill and project counts.
- `GET /api/roadmap/:careerId` uses a variable-length `[:PREREQUISITE_FOR*0..]` traversal to return the complete roadmap.
- `GET /api/skill/:id` is backed by a parameterized skill lookup; `getSkillConnections` demonstrates recursive prerequisites plus associated projects.
- `GET /api/career/:id` traverses `Career → Skill → Technology` to find a role’s technologies.
- `GET /api/search?q=` searches graph node labels by a parameterized term.

All Cypher uses `$parameters`; no query strings are constructed from user input.

## Folder structure

```text
src/app          Pages and API routes
src/components   Reusable UI and React Flow visualization
src/lib          Database connection and client utilities
src/services     Parameterized Cypher query layer
src/types        Shared domain types
scripts          CognoDB seed script
```

## Screenshots

_Add hosted-demo screenshots here before submission._

## Future improvements

- Save learner progress and completed projects.
- Add skill duration estimates and personalized recommendations.
- Add graph filtering and technology relationship details.
