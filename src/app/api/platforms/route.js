import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req) {
  const { name } = await req.json();

  if (!name) {
    return NextResponse.json(
      { error: "El nombre es obligatorio" },
      { status: 400 }
    );
  }

  try {
    const platform = await prisma.platform.create({
      data: { name },
    });

    return NextResponse.json({ message: "Plataforma registrada", platform });
  } catch (error) {
    return NextResponse.json(
      { error: "Error al registrar plataforma" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const platforms = await prisma.platform.findMany();
    return NextResponse.json(platforms);
  } catch (error) {
    return NextResponse.json(
      { error: "Error al obtener plataformas" },
      { status: 500 }
    );
  }
}
