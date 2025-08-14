"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import "./styles/videojuegos.css";
import { FaEye, FaEdit, FaTrash, FaSearch, FaSignOutAlt } from "react-icons/fa";

export default function ListaVideojuegos() {
  const router = useRouter();
  const [videojuegos, setVideojuegos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerVideojuegos = async () => {
      try {
        const res = await fetch("/api/games");
        const data = await res.json();
        setVideojuegos(data);
      } catch (error) {
        console.error("Error al obtener videojuegos:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerVideojuegos();
  }, []);

  const irACrear = () => {
    router.push("/videojuegos/crear");
  };

  const irAEditar = (id) => {
    router.push(`/videojuegos/editar/${id}`);
  };

  const irAVer = (id) => {
    router.push(`/videojuegos/ver/${id}`);
  };

  const eliminar = async (id) => {
    const confirmacion = confirm(
      "¿Seguro que quieres eliminar este videojuego?"
    );
    if (confirmacion) {
      try {
        const res = await fetch(`/api/games/${id}`, {
          method: "DELETE",
        });

        if (res.ok) {
          setVideojuegos(videojuegos.filter((j) => j.id !== id));
        } else {
          alert("No se pudo eliminar el videojuego.");
        }
      } catch (error) {
        console.error("Error al eliminar videojuego:", error);
      }
    }
  };

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <div className="videojuegos-container">
      <h2>Administrar videoJuegos</h2>
      <div className="top-bar">
        <button className="btn-add" onClick={irACrear}>
          + Adicionar
        </button>
        <button className="btn-logout" onClick={cerrarSesion}>
          <FaSignOutAlt /> Salir
        </button>
      </div>

      {cargando ? (
        <p>Cargando...</p>
      ) : (
        <div className="videojuegos-lista">
          {videojuegos.map((juego) => (
            <div className="videojuego-card" key={juego.id}>
              <img
                src={`/covers/${juego.cover || "default.jpg"}`}
                alt={juego.title}
                className="imagen-portada"
              />
              <div className="info">
                <p className="consola">
                  {juego.platform?.name || "Sin consola"}
                </p>
                <p className="titulo">{juego.title}</p>
              </div>
              <div className="acciones">
                <button onClick={() => irAVer(juego.id)} title="Ver">
                  <FaSearch />
                </button>
                <button onClick={() => irAEditar(juego.id)} title="Editar">
                  <FaEdit />
                </button>
                <button onClick={() => eliminar(juego.id)} title="Eliminar">
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
