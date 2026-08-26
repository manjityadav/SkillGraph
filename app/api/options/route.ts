import { NextResponse } from "next/server";
import driver from "@/lib/congnodb";

export async function GET() {
  const session = driver.session();

  try {
    // Get all skills
    const skillsResult = await session.run(`
      MATCH (s:Skill)
      RETURN s.name AS name, s.category AS category
      ORDER BY s.name
    `);

    const skills = skillsResult.records.map((record) => ({
      name: record.get("name"),
      category: record.get("category"),
    }));

    // Get all roles
    const rolesResult = await session.run(`
      MATCH (r:Role)
      RETURN r.name AS name, r.level AS level
      ORDER BY r.name
    `);

    const roles = rolesResult.records.map((record) => ({
      name: record.get("name"),
      level: record.get("level"),
    }));

    return NextResponse.json({
      success: true,
      skills,
      roles,
    });
  } catch (error) {
    console.error("Options API error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch skills and roles",
      },
      { status: 500 }
    );
  } finally {
    await session.close();
  }
}