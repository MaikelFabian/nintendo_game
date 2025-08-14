import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "swagger.yaml");
    const yaml = await readFile(filePath, "utf8");
    return new NextResponse(yaml, {
      status: 200,
      headers: { "Content-Type": "text/yaml; charset=utf-8" },
    });
  } catch (err) {
    return NextResponse.json(
      { error: "No se pudo leer swagger.yaml" },
      { status: 500 }
    );
  }
}
