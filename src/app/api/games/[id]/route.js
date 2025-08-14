
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

const prisma = new PrismaClient();

export async function GET(req, { params }) {
  const { id } = params;

  try {
    const game = await prisma.game.findUnique({
      where: { id: parseInt(id) },
      include: {
        platform: true,
        category: true,
      },
    });

    if (!game) {
      return NextResponse.json(
        { error: "Videojuego no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(game);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Error al buscar el videojuego" },
      { status: 500 }
    );
  }
}
//put 
export async function PUT(req, { params }) {
  const { id } = params;

  try {
    const formData = await req.formData();

    const titulo = formData.get("titulo");
    const anio = parseInt(formData.get("anio"));
    const consola = parseInt(formData.get("consola"));
    const categoriaId = parseInt(formData.get("categoriaId"));
    const imagen = formData.get("imagen");

    // Verificar que el videojuego exista
    const existingGame = await prisma.game.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existingGame) {
      return NextResponse.json(
        { error: "Videojuego no encontrado" },
        { status: 404 }
      );
    }

    let coverName = existingGame.cover; // por defecto la misma portada

    if (imagen && imagen.name) {
      // Guardar nueva imagen
      const bytes = await imagen.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const uploadDir = path.join(process.cwd(), "public", "covers");

      await mkdir(uploadDir, { recursive: true });
      coverName = imagen.name;
      await writeFile(path.join(uploadDir, coverName), buffer);
    }

    // Actualizar videojuego
    const updatedGame = await prisma.game.update({
      where: { id: parseInt(id) },
      data: {
        title: titulo,
        year: anio,
        cover: coverName,
        platform_id: consola,
        category_id: categoriaId,
      },
    });

    return NextResponse.json({
      message: "Videojuego actualizado correctamente",
      game: updatedGame,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "No se pudo actualizar" },
      { status: 500 }
    );
  }
}

export async function DELETE(req, { params }) {
  const { id } = params;

  try {
    const deleted = await prisma.game.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({
      message: "Videojuego eliminado correctamente",
      game: deleted,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "No se pudo eliminar" }, { status: 500 });
  }
}
