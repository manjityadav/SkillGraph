import { NextResponse } from "next/server";
import driver from "@/lib/congnodb";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params;

  const session = driver.session();

  try {
    // Get the main skill
    const skillResult = await session.run(
      `
      MATCH (s:Skill {name: $name})
      RETURN s
      `,
      { name }
    );

    if (skillResult.records.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Skill not found",
        },
        { status: 404 }
      );
    }

    const skill = skillResult.records[0].get("s").properties;

    // Get prerequisite skills
    const prerequisiteResult = await session.run(
      `
      MATCH (prerequisite:Skill)-[:PREREQUISITE_FOR]->(s:Skill {name: $name})
      RETURN prerequisite.name AS name
      `,
      { name }
    );

    const prerequisites = prerequisiteResult.records.map(
      (record) => record.get("name")
    );

    // Get skills that can be learned next
    const nextSkillsResult = await session.run(
      `
      MATCH (s:Skill {name: $name})-[:PREREQUISITE_FOR]->(next:Skill)
      RETURN next.name AS name
      `,
      { name }
    );

    const nextSkills = nextSkillsResult.records.map(
      (record) => record.get("name")
    );

    // Get roles that require this skill
    const rolesResult = await session.run(
      `
      MATCH (s:Skill {name: $name})-[:REQUIRED_FOR]->(r:Role)
      RETURN r.name AS name
      `,
      { name }
    );

    const roles = rolesResult.records.map(
      (record) => record.get("name")
    );

    return NextResponse.json({
      success: true,
      skill,
      prerequisites,
      nextSkills,
      roles,
    });

  } catch (error) {
    console.error("Skill API error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch skill data",
      },
      { status: 500 }
    );

  } finally {
    await session.close();
  }
}