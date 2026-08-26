import { NextResponse } from "next/server";
import driver from "@/lib/congnodb";

export async function POST(request: Request) {
  let session;

  try {
    // Get data sent from the frontend
    const body = await request.json();

    const { targetRole, currentSkills } = body;

    // Validate input
    if (!targetRole || !Array.isArray(currentSkills)) {
      return NextResponse.json(
        {
          success: false,
          error: "targetRole and currentSkills are required",
        },
        { status: 400 }
      );
    }

    session = driver.session();

    // Find skills required for the target role
    // that are NOT in the user's current skills
    const result = await session.run(
      `
      MATCH (s:Skill)-[:REQUIRED_FOR]->(r:Role {name: $targetRole})
      WHERE NOT s.name IN $currentSkills

      RETURN s.name AS name, s.category AS category
      ORDER BY s.name
      `,
      {
        targetRole,
        currentSkills,
      }
    );

    const missingSkills = result.records.map((record) => ({
      name: record.get("name"),
      category: record.get("category"),
    }));

    return NextResponse.json({
      success: true,
      targetRole,
      currentSkills,
      missingSkills,
      totalMissing: missingSkills.length,
    });

  } catch (error) {
    console.error("Skill gap API error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to analyze skill gap",
      },
      { status: 500 }
    );

  } finally {
    if (session) {
      await session.close();
    }
  }
}