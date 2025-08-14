import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "clave-super-secreta";

export function middleware(req) {
  const { pathname } = req.nextUrl;

  const rutasProtegidas = [
    "/api/users",
    "/api/games",
    "/api/platforms",
    "/api/categories",
  ];

  const requiereToken = rutasProtegidas.some((path) =>
    pathname.startsWith(path)
  );

  if (!requiereToken) return NextResponse.next();

  const token = req.headers.get("authorization");

  if (!token) {
    return NextResponse.json(
      { error: "Token no proporcionado" },
      { status: 401 }
    );
  }

  try {
    jwt.verify(token, JWT_SECRET);
    return NextResponse.next();
  } catch (err) {
    return NextResponse.json(
      { error: "Token inválido o expirado" },
      { status: 403 }
    );
  }
}
