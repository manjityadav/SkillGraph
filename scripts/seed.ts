import "dotenv/config";
import driver from "../lib/congnodb";

const skills = [
  { name: "JavaScript", category: "Programming" },
  { name: "TypeScript", category: "Programming" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "NestJS", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Redis", category: "Database" },
  { name: "Docker", category: "DevOps" },
  { name: "Linux", category: "Operating System" },
  { name: "Networking", category: "Fundamentals" },
  { name: "System Design", category: "Architecture" },
  { name: "Distributed Systems", category: "Architecture" },
  { name: "RabbitMQ", category: "Message Queue" },
];

const roles = [
  { name: "Backend Developer", level: "Mid" },
  { name: "Senior Backend Developer", level: "Senior" },
  { name: "Software Architect", level: "Senior" },
];

async function seedDatabase() {
  const session = driver.session();

  try {
    console.log("Starting database seed...");

    // Create Skill nodes
    for (const skill of skills) {
      await session.run(
        `
        MERGE (s:Skill {name: $name})
        SET s.category = $category
        `,
        skill
      );
    }

    // Create Role nodes
    for (const role of roles) {
      await session.run(
        `
        MERGE (r:Role {name: $name})
        SET r.level = $level
        `,
        role
      );
    }

    console.log("Skills and roles created successfully!");

    // Create prerequisite relationships
const prerequisites = [
  ["JavaScript", "TypeScript"],
  ["JavaScript", "Node.js"],
  ["TypeScript", "Node.js"],
  ["Node.js", "Express.js"],
  ["Node.js", "NestJS"],
  ["Linux", "Docker"],
  ["Networking", "Docker"],
  ["PostgreSQL", "Redis"],
  ["Node.js", "System Design"],
  ["Redis", "Distributed Systems"],
  ["System Design", "Distributed Systems"],
];

for (const [from, to] of prerequisites) {
  await session.run(
    `
    MATCH (from:Skill {name: $from})
    MATCH (to:Skill {name: $to})

    MERGE (from)-[:PREREQUISITE_FOR]->(to)
    `,
    { from, to }
  );
}

// Create Skill -> Role relationships
const roleRequirements = [
  ["JavaScript", "Backend Developer"],
  ["Node.js", "Backend Developer"],
  ["Express.js", "Backend Developer"],
  ["PostgreSQL", "Backend Developer"],

  ["TypeScript", "Senior Backend Developer"],
  ["Node.js", "Senior Backend Developer"],
  ["Redis", "Senior Backend Developer"],
  ["Docker", "Senior Backend Developer"],
  ["System Design", "Senior Backend Developer"],
  ["Distributed Systems", "Senior Backend Developer"],
];

for (const [skill, role] of roleRequirements) {
  await session.run(
    `
    MATCH (s:Skill {name: $skill})
    MATCH (r:Role {name: $role})

    MERGE (s)-[:REQUIRED_FOR]->(r)
    `,
    { skill, role }
  );
}

// Create Role -> Role relationships
const roleProgressions = [
  ["Backend Developer", "Senior Backend Developer"],
  ["Senior Backend Developer", "Software Architect"],
];

for (const [from, to] of roleProgressions) {
  await session.run(
    `
    MATCH (from:Role {name: $from})
    MATCH (to:Role {name: $to})

    MERGE (from)-[:CAN_PROGRESS_TO]->(to)
    `,
    { from, to }
  );
}

console.log("Relationships created successfully!");

  } catch (error) {
    console.error("Seed error:", error);
  } finally {
    await session.close();
    await driver.close();
  }
}

seedDatabase();