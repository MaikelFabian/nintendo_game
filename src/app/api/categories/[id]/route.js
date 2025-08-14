
import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

// GET
export async function GET(req, { params }) {
  const { id } = params;

  try {
    const category = await prisma.category.findUnique({
      where: { id: parseInt(id) },
    });

    if (!category) {
      return NextResponse.json(
        { error: "Categoría no encontrada" },
        { status: 404 }
      );
    }

    return NextResponse.json(category);
  } catch (error) {
    return NextResponse.json(
      { error: "Error al obtener la categoría" },
      { status: 500 }
    );
  }
}

// PUT
export async function PUT(req, { params }) {
  const { id } = params;
  const { name } = await req.json();

  try {
    const updated = await prisma.category.update({
      where: { id: parseInt(id) },
      data: { name },
    });

    return NextResponse.json({
      message: "Categoría actualizada",
      category: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Error al actualizar la categoría" },
      { status: 500 }
    );
  }
}

// DELETE
export async function DELETE(req, { params }) {
  const { id } = params;

  try {
    const deleted = await prisma.category.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({
      message: "Categoría eliminada",
      category: deleted,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Error al eliminar la categoría" },
      { status: 500 }
    );
  }
}
