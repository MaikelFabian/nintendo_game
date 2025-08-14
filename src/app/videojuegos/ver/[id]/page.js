"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import "../../styles/ver.css"; // Estilos personalizados

export default function VerVideojuego() {
  const { id } = useParams();
  const router = useRouter();
  const [juego, setJuego] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerVideojuego = async () => {
      try {
        const res = await fetch(`/api/games/${id}`);
        if (!res.ok) {
          throw new Error("No se pudo obtener el videojuego");
        }
        const data = await res.json();
        setJuego(data);
      } catch (error) {
        console.error("Error al obtener videojuego:", error);
      } finally {
        setCargando(false);
      }
    };

    if (id) {
      obtenerVideojuego();
    }
  }, [id]);

  if (cargando) {
    return <p style={{ textAlign: "center" }}>Cargando...</p>;
  }

  if (!juego) {
    return <p style={{ textAlign: "center" }}>Videojuego no encontrado</p>;
  }

  return (
    <div className="ver-container">
      <h1>{juego.title}</h1>
      <img
        src={`/covers/${juego.cover || "default.jpg"}`}
        alt={juego.title}
        className="imagen-grande"
      />
      <p>
        <strong>Año:</strong> {juego.year}
      </p>
      <p>
        <strong>Consola:</strong> {juego.platform?.name || "Sin consola"}
      </p>
      <p>
        <strong>Categoría:</strong> {juego.category?.name || "Sin categoría"}
      </p>
      <button
        className="btn-volver"
        onClick={() => router.push("/videojuegos")}
      >
        Volver
      </button>
    </div>
  );
}
