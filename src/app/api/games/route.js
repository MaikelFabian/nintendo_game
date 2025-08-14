
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

const prisma = new PrismaClient();

// POST: Registrar un nuevo videojuego
export async function POST(req) {
  try {
    const formData = await req.formData();

    const titulo = formData.get("titulo");
    const anio = parseInt(formData.get("anio"));
    const consola = parseInt(formData.get("consola"));
    const categoriaId = parseInt(formData.get("categoriaId"));
    const imagen = formData.get("imagen");

    if (
      !titulo ||
      isNaN(anio) ||
      isNaN(consola) ||
      isNaN(categoriaId) ||
      !imagen
    ) {
      return NextResponse.json(
        { error: "Todos los campos son obligatorios" },
        { status: 400 }
      );
    }

    // Validar formato de la imagen
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/webp",
    ];

    if (!allowedTypes.includes(imagen.type)) {
      return NextResponse.json(
        { error: "Formato de imagen no permitido" },
        { status: 400 }
      );
    }

    // Guardar la imagen en /public/covers
    const bytes = await imagen.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const uploadDir = path.join(process.cwd(), "public", "covers");

    await mkdir(uploadDir, { recursive: true });

    const filePath = path.join(uploadDir, imagen.name);
    await writeFile(filePath, buffer);

    // Validar si existen la plataforma y la categoría
    const plataforma = await prisma.platform.findUnique({
      where: { id: consola },
    });
    const categoria = await prisma.category.findUnique({
      where: { id: categoriaId },
    });

    if (!plataforma || !categoria) {
      return NextResponse.json(
        { error: "Plataforma o categoría inválida" },
        { status: 404 }
      );
    }

    // Registrar el videojuego
    const newGame = await prisma.game.create({
      data: {
        title: titulo,
        year: anio,
        cover: imagen.name,
        platform_id: consola,
        category_id: categoriaId,
      },
    });

    return NextResponse.json({
      message: "Videojuego registrado correctamente",
      game: newGame,
    });
  } catch (error) {
    console.error("Error al registrar videojuego:", error);
    return NextResponse.json(
      { error: "Error al registrar el videojuego" },
      { status: 500 }
    );
  }
}

// GET: Mostrar todos los videojuegos
export async function GET() {
  try {
    const games = await prisma.game.findMany({
      include: {
        platform: true,
        category: true,
      },
    });

    return NextResponse.json(games);
  } catch (error) {
    console.error("Error al obtener videojuegos:", error);
    return NextResponse.json(
      { error: "Error al obtener los videojuegos" },
      { status: 500 }
    );
  }
}
