# SkillGraph

A graph-powered career exploration application that helps users identify missing skills for a target role and discover connected learning paths.

Built using **Next.js, TypeScript, CognoDB, and the official Neo4j JavaScript Driver**.

## Live Demo

🔗 **Live App:** https://skillgraph-bay.vercel.app/

## Features

- Select your current technical skills
- Choose a target career role
- Identify missing skills using graph relationships
- Explore multi-hop learning paths between technologies
- Dynamic data loaded from CognoDB
- Loading, empty, and error states
- Secure environment-based database configuration

## Why a Graph Database?

Skills and career roles are highly connected.

A skill can be:

- A prerequisite for another skill
- Connected to multiple technologies
- Required for multiple career roles

For example:

```text
JavaScript → TypeScript → Node.js → NestJS
                                ↓
                         System Design
                                ↓
                      Distributed Systems
```

Graph databases make it natural to traverse these relationships and discover multi-hop paths without complex joins.

## Graph Data Model

### Nodes

```text
(:Skill)
(:Role)
```

### Relationships

```text
(:Skill)-[:PREREQUISITE_FOR]->(:Skill)

(:Skill)-[:CAN_PROGRESS_TO]->(:Skill)

(:Skill)-[:REQUIRED_FOR]->(:Role)
```

### Example

```text
JavaScript
    │
    ▼
TypeScript
    │
    ▼
Node.js ──────────► Backend Developer
    │
    ├──► Express.js
    │
    ├──► NestJS
    │
    ▼
System Design
    │
    ▼
Distributed Systems
```

## Tech Stack

- **Frontend & Backend:** Next.js
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Graph Database:** CognoDB
- **Database Driver:** Neo4j JavaScript Driver
- **Query Language:** OpenCypher

## Main Graph Queries

### Skill Gap Analysis

Find skills required for a role that the user does not currently have.

```cypher
MATCH (s:Skill)-[:REQUIRED_FOR]->(r:Role {name: $targetRole})
WHERE NOT s.name IN $currentSkills
RETURN s.name, s.category
```

### Multi-Hop Career Path

Explore connected skills across multiple relationships.

```cypher
MATCH path =
(start:Skill {name: $skill})
-[:CAN_PROGRESS_TO*2..5]->
(next:Skill)
RETURN [node IN nodes(path) | node.name]
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/skillgraph.git
cd skillgraph
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file:

```env
COGNODB_URI=your_cognodb_uri
COGNODB_USERNAME=cognodb
COGNODB_PASSWORD=your_password
```

### 4. Seed the database

```bash
npm run seed
```

### 5. Run the application

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## API Endpoints

| Endpoint | Description |
|---|---|
| `GET /api/test` | Test CognoDB connection |
| `GET /api/options` | Get available skills and roles |
| `GET /api/skills/[name]` | Get skill relationships |
| `GET /api/career-path?skill=JavaScript` | Explore multi-hop learning paths |
| `POST /api/skill-gap` | Analyze missing skills for a role |

## Project Structure

```text
skillgraph/
├── app/
│   ├── api/
│   └── page.tsx
├── components/
│   └── CareerPathExplorer.tsx
├── lib/
│   └── cognodb.ts
├── scripts/
│   └── seed.ts
└── README.md
```


## Deployment

The application is deployed on **Vercel** with CognoDB credentials configured as environment variables.

## Author

**Manjeet Yadav**

Built for the **Wexa AI CognoDB Graph Database Take-Home Assignment**.
