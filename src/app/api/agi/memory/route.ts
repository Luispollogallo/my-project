import { NextResponse } from "next/server";
import fs from "fs";

export async function GET() {
  const path = "data/memory.json";
  try {
    if (!fs.existsSync(path)) {
      return NextResponse.json({ history: [] });
    }
    const content = JSON.parse(fs.readFileSync(path, "utf8") || "[]");
    return NextResponse.json({ history: content });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
