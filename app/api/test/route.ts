import { NextResponse } from "next/server";
import driver from "@/lib/congnodb";

export async function GET() {
  const session = driver.session();

  try {
    const result = await session.run(
      "RETURN 'CognoDB connected successfully!' AS message"
    );

    const message = result.records[0].get("message");

    return NextResponse.json({
      success: true,
      message,
    });
  } catch (error) {
    console.error("CognoDB connection error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to connect to CognoDB",
      },
      { status: 500 }
    );
  } finally {
    await session.close();
  }
}