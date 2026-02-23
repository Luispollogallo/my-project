import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { problem } = await req.json();

    // Simulación de "razonamiento cognitivo"
    const reasoning = `Analizando contexto y posibles estrategias sobre: "${problem}".`;
    const action = `Generando respuesta optimizada basada en patrones anteriores.`;

    // Guardar registro simulado en memoria local temporal
    const fs = require("fs");
    const path = "data/memory.json";
    const timestamp = new Date().toLocaleString();
    const newEntry = { topic: problem, reasoning, action, timestamp };

    let current = [];
    if (fs.existsSync(path)) {
      current = JSON.parse(fs.readFileSync(path, "utf8") || "[]");
    }
    current.unshift(newEntry);
    fs.writeFileSync(path, JSON.stringify(current.slice(0, 50), null, 2));

    return NextResponse.json({ result: { reasoning, action } });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
