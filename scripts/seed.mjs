import neo4j from "neo4j-driver";

// Read Neo4j credentials from .env.local (provided by the npm seed command).
const { DATABASE_URI, DATABASE_USERNAME, DATABASE_PASSWORD } = process.env;
if (!DATABASE_URI || !DATABASE_USERNAME || !DATABASE_PASSWORD)
  throw new Error(
    "Missing DATABASE_URI, DATABASE_USERNAME, or DATABASE_PASSWORD.",
  );
// Convert human-readable names into stable, URL-friendly graph IDs.
const id = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
// Source list used to create Skill nodes in the learning graph.
const skillNames = [
  "HTML",
  "CSS",
  "JavaScript",
  "Git",
  "TypeScript",
  "React",
  "Next.js",
  "Accessibility",
  "Responsive Design",
  "State Management",
  "Node.js",
  "Express",
  "REST API",
  "GraphQL",
  "MongoDB",
  "PostgreSQL",
  "Redis",
  "Authentication",
  "API Security",
  "Testing",
  "Python",
  "Docker",
  "Linux",
  "CI/CD",
  "Cloud Fundamentals",
  "AWS",
  "Kubernetes",
  "Terraform",
  "Monitoring",
  "React Native",
  "Mobile UI",
  "iOS Fundamentals",
  "Android Fundamentals",
  "System Design",
  "Algorithms",
  "Data Structures",
  "Web Performance",
  "Message Queues",
  "Microservices",
  "WebSockets",
];
// Custom descriptions override the generic description for key skills.
const descriptions = {
  HTML: "Structure semantic, accessible web content.",
  CSS: "Style responsive and polished user interfaces.",
  JavaScript: "Build interactive applications for web and server.",
  Git: "Collaborate safely with version control.",
  TypeScript: "Add confidence and clarity with static types.",
  React: "Compose reusable interface components.",
  "Next.js": "Ship full-stack React applications.",
  Docker: "Package applications into portable containers.",
  "REST API": "Design predictable HTTP interfaces.",
  Authentication: "Protect users and application resources.",
};
// Enrich each name with the fields stored on the Skill node.
const skills = skillNames.map((name, i) => ({
  id: id(name),
  name,
  description:
    descriptions[name] ||
    `Develop practical ${name} capabilities for modern software teams.`,
  difficulty: i < 10 ? "Beginner" : i < 28 ? "Intermediate" : "Advanced",
}));
// Career node definitions: ID, display title, and introductory copy.
const careers = [
  [
    "frontend-developer",
    "Frontend Developer",
    "Create fast, delightful, inclusive web experiences.",
  ],
  [
    "backend-developer",
    "Backend Developer",
    "Design secure APIs and services that power products.",
  ],
  [
    "full-stack-developer",
    "Full Stack Developer",
    "Own features from user interface to production data.",
  ],
  [
    "mobile-developer",
    "Mobile Developer",
    "Build high-quality applications for devices on the move.",
  ],
  [
    "devops-engineer",
    "DevOps Engineer",
    "Make software delivery reliable, observable, and scalable.",
  ],
  [
    "platform-engineer",
    "Platform Engineer",
    "Enable product teams with durable internal infrastructure.",
  ],
].map(([id, title, description]) => ({ id, title, description }));
// Technologies are separate nodes, connected to the skills that use them.
const technologies = [
  "HTML5",
  "CSS3",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "Docker",
  "GitHub Actions",
  "AWS",
  "Kubernetes",
  "Terraform",
  "Redis",
  "Jest",
  "React Native",
].map((name) => ({ id: id(name), name }));
// Project nodes give learners practical milestones at three levels.
const projectTitles = [
  "Portfolio Website",
  "Accessible Design System",
  "Task Dashboard",
  "E-commerce Storefront",
  "Realtime Chat API",
  "URL Shortener",
  "Auth Service",
  "Blog CMS",
  "Analytics API",
  "Booking Platform",
  "Mobile Habit Tracker",
  "Weather App",
  "CI Pipeline",
  "Containerized API",
  "Infrastructure Module",
  "Kubernetes Deployment",
  "Monitoring Dashboard",
  "Event Processor",
  "Team Knowledge Base",
  "Feature Flag Service",
];
const projects = projectTitles.map((title, i) => ({
  id: id(title),
  title,
  level: i < 7 ? "Beginner" : i < 14 ? "Intermediate" : "Advanced",
}));
// Directed skill relationships: the first skill is needed before the second.
const prerequisites = [
  ["HTML", "CSS"],
  ["CSS", "JavaScript"],
  ["JavaScript", "TypeScript"],
  ["JavaScript", "React"],
  ["React", "Next.js"],
  ["Git", "CI/CD"],
  ["JavaScript", "Node.js"],
  ["Node.js", "Express"],
  ["Express", "REST API"],
  ["REST API", "Authentication"],
  ["Authentication", "API Security"],
  ["Docker", "Kubernetes"],
  ["Linux", "Docker"],
  ["Docker", "CI/CD"],
  ["Cloud Fundamentals", "AWS"],
  ["AWS", "Terraform"],
  ["Terraform", "Kubernetes"],
  ["Testing", "CI/CD"],
  ["Algorithms", "Data Structures"],
  ["Data Structures", "System Design"],
  ["Node.js", "Microservices"],
  ["Microservices", "Message Queues"],
  ["React", "React Native"],
  ["React Native", "Mobile UI"],
].map(([from, to]) => ({ from: id(from), to: id(to) }));
// Maps each career to the skills required for that role.
const required = {
  "frontend-developer": [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Accessibility",
    "Responsive Design",
    "Testing",
    "Git",
  ],
  "backend-developer": [
    "JavaScript",
    "Node.js",
    "Express",
    "REST API",
    "PostgreSQL",
    "MongoDB",
    "Authentication",
    "Testing",
    "Docker",
    "System Design",
  ],
  "full-stack-developer": [
    "React",
    "Next.js",
    "Node.js",
    "REST API",
    "PostgreSQL",
    "Authentication",
    "Git",
    "Docker",
  ],
  "mobile-developer": [
    "JavaScript",
    "TypeScript",
    "React",
    "React Native",
    "Mobile UI",
    "Testing",
    "Git",
  ],
  "devops-engineer": [
    "Git",
    "Linux",
    "Docker",
    "CI/CD",
    "AWS",
    "Kubernetes",
    "Terraform",
    "Monitoring",
  ],
  "platform-engineer": [
    "Docker",
    "Kubernetes",
    "Terraform",
    "AWS",
    "System Design",
    "Microservices",
    "Monitoring",
    "CI/CD",
  ],
};
// Open one Neo4j session for the complete seed operation.
const driver = neo4j.driver(
  DATABASE_URI,
  neo4j.auth.basic(DATABASE_USERNAME, DATABASE_PASSWORD),
);
const session = driver.session();
// Small helper that executes parameterised Cypher queries through the session.
const run = (cypher, rows = {}) => session.run(cypher, rows);
try {
  // Reset the graph so re-running the seed always produces predictable data.
  await run("MATCH (n) DETACH DELETE n");
  // Create nodes before relationships so every relationship has valid endpoints.
  await run(
    "UNWIND $rows AS row CREATE (:Skill {id:row.id,name:row.name,description:row.description,difficulty:row.difficulty})",
    { rows: skills },
  );
  await run(
    "UNWIND $rows AS row CREATE (:Career {id:row.id,title:row.title,description:row.description})",
    { rows: careers },
  );
  await run(
    "UNWIND $rows AS row CREATE (:Technology {id:row.id,name:row.name})",
    { rows: technologies },
  );
  await run(
    "UNWIND $rows AS row CREATE (:Project {id:row.id,title:row.title,level:row.level})",
    { rows: projects },
  );
  await run(
    "UNWIND $rows AS row MATCH (a:Skill {id:row.from}) MATCH (b:Skill {id:row.to}) MERGE (a)-[:PREREQUISITE_FOR]->(b)",
    { rows: prerequisites },
  );
  // Flatten the career-to-skills map into rows accepted by Cypher UNWIND.
  const req = Object.entries(required).flatMap(([career, names]) =>
    names.map((name) => ({ career, skill: id(name) })),
  );
  await run(
    "UNWIND $rows AS row MATCH (c:Career {id:row.career}) MATCH (s:Skill {id:row.skill}) MERGE (c)-[:REQUIRES]->(s)",
    { rows: req },
  );
  // Assign an example technology to each skill in a round-robin pattern.
  const uses = skills.map((s, i) => ({
    skill: s.id,
    tech: technologies[i % technologies.length].id,
  }));
  await run(
    "UNWIND $rows AS row MATCH (s:Skill {id:row.skill}) MATCH (t:Technology {id:row.tech}) MERGE (s)-[:USES]->(t)",
    { rows: uses },
  );
  // Attach two skills to every project to make project recommendations useful.
  const projectLinks = projects.flatMap((p, i) => [
    { project: p.id, skill: skills[i % skills.length].id },
    { project: p.id, skill: skills[(i + 5) % skills.length].id },
  ]);
  await run(
    "UNWIND $rows AS row MATCH (s:Skill {id:row.skill}) MATCH (p:Project {id:row.project}) MERGE (s)-[:USED_IN]->(p)",
    { rows: projectLinks },
  );
  // Link each project to a target career, also using a round-robin pattern.
  const targets = projects.map((p, i) => ({
    project: p.id,
    career: careers[i % careers.length].id,
  }));
  await run(
    "UNWIND $rows AS row MATCH (p:Project {id:row.project}) MATCH (c:Career {id:row.career}) MERGE (p)-[:TARGETS]->(c)",
    { rows: targets },
  );
  // Query relationship totals as a concise verification of the seed result.
  const check = await run(
    "MATCH ()-[r]->() RETURN type(r) AS type, count(r) AS total ORDER BY type",
  );
  console.log(
    `Seeded ${skills.length} skills, ${careers.length} careers, ${projects.length} projects, ${technologies.length} technologies.`,
  );
  console.table(
    check.records.map((record) => ({
      type: record.get("type"),
      total: record.get("total").toNumber(),
    })),
  );
} finally {
  // Always release network resources, even when one of the Cypher queries fails.
  await session.close();
  await driver.close();
}
