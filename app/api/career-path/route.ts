import { NextResponse } from "next/server";
import driver from "@/lib/congnodb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const skillName = searchParams.get("skill");

  if (!skillName) {
    return NextResponse.json(
      {
        success: false,
        error: "Please provide a skill name",
      },
      { status: 400 }
    );
  }

  const session = driver.session();

  try {
    const result = await session.run(
      `
      MATCH path =
        (start:Skill {name: $skillName})
        -[:PREREQUISITE_FOR*2..5]->
        (connected:Skill)

      RETURN
        [node IN nodes(path) | node.name] AS path
      `,
      { skillName }
    );

    const paths = result.records.map((record) =>
      record.get("path")
    );

    return NextResponse.json({
      success: true,
      startingSkill: skillName,
      paths,
    });

  } catch (error) {
    console.error("Career path API error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch career path",
      },
      { status: 500 }
    );

  } finally {
    await session.close();
  }
}