import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req, { params }) {
  const { id } = params;

  try {
    const platform = await prisma.platform.findUnique({
      where: { id: parseInt(id) },
    });

    if (!platform) {
      return NextResponse.json(
        { error: "Plataforma no encontrada" },
        { status: 404 }
      );
    }

    return NextResponse.json(platform);
  } catch (error) {
    return NextResponse.json(
      { error: "Error al obtener la plataforma" },
      { status: 500 }
    );
  }
}

// PUT
export async function PUT(req, { params }) {
  const { id } = params;
  const { name } = await req.json();

  try {
    const updated = await prisma.platform.update({
      where: { id: parseInt(id) },
      data: { name },
    });

    return NextResponse.json({
      message: "Plataforma actualizada",
      platform: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Error al actualizar la plataforma" },
      { status: 500 }
    );
  }
}

// DELETE
export async function DELETE(req, { params }) {
  const { id } = params;

  try {
    const deleted = await prisma.platform.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({
      message: "Plataforma eliminada",
      platform: deleted,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Error al eliminar la plataforma" },
      { status: 500 }
    );
  }
}
