"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import "../../styles/add.css"; // Tu CSS con las clases que me diste

export default function EditarVideojuego() {
  const { id } = useParams();
  const router = useRouter();

  const [titulo, setTitulo] = useState("");
  const [anio, setAnio] = useState("");
  const [consola, setConsola] = useState("");
  const [categoriaId, setCategoriaId] = useState("");
  const [imagen, setImagen] = useState(null);
  const [imagenActual, setImagenActual] = useState("");
  const [cargando, setCargando] = useState(true);

  const [plataformas, setPlataformas] = useState([]);
  const [categorias, setCategorias] = useState([]);

  // Cargar videojuego actual
  useEffect(() => {
    const obtenerVideojuego = async () => {
      try {
        const res = await fetch(`/api/games/${id}`);
        if (!res.ok) throw new Error("Error al obtener videojuego");
        const data = await res.json();

        setTitulo(data.title || "");
        setAnio(data.year || "");
        setConsola(data.platform_id || "");
        setCategoriaId(data.category_id || "");
        setImagenActual(data.image_url || "");
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setCargando(false);
      }
    };

    if (id) obtenerVideojuego();
  }, [id]);

  // Cargar listas de plataformas y categorías
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const [resPlataformas, resCategorias] = await Promise.all([
          fetch("/api/platforms"),
          fetch("/api/categories"),
        ]);
        setPlataformas(await resPlataformas.json());
        setCategorias(await resCategorias.json());
      } catch (error) {
        console.error("Error al obtener listas:", error);
      }
    };

    obtenerDatos();
  }, []);

  const handleImagenChange = (e) => {
    const file = e.target.files[0];
    setImagen(file);
    if (file) {
      setImagenActual(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!titulo || !anio || !consola || !categoriaId) {
      alert("⚠️ Todos los campos son obligatorios");
      return;
    }

    const formData = new FormData();
    formData.append("titulo", titulo);
    formData.append("anio", anio);
    formData.append("consola", consola);
    formData.append("categoriaId", categoriaId);
    if (imagen) formData.append("imagen", imagen);

    try {
      const res = await fetch(`/api/games/${id}`, {
        method: "PUT",
        body: formData,
      });

      if (res.ok) {
        alert("✅ Videojuego actualizado correctamente");
        router.push("/videojuegos");
      } else {
        const err = await res.json();
        alert(`❌ Error: ${err.error || "No se pudo actualizar"}`);
      }
    } catch (error) {
      console.error("Error al actualizar:", error);
      alert("❌ Error de conexión con el servidor");
    }
  };

  if (cargando) return <p style={{ textAlign: "center" }}>Cargando...</p>;

  return (
    <div className="form-container">
      <div className="form-card">
        <h1>Editar VideoJuego</h1>

        {imagenActual && (
          <div className="preview-container">
            <img
              src={imagenActual}
              alt="Vista previa"
              className="preview-image"
            />
          </div>
        )}

        <form className="form-styled" onSubmit={handleSubmit}>
          <label>
            <span>Título:</span>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
          </label>

          <label>
            <span>Año:</span>
            <input
              type="number"
              value={anio}
              onChange={(e) => setAnio(e.target.value)}
              required
            />
          </label>

          <label>
            <span>Consola:</span>
            <select
              value={consola}
              onChange={(e) => setConsola(e.target.value)}
              required
            >
              <option value="">Selecciona la consola</option>
              {plataformas.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>Categoría:</span>
            <select
              value={categoriaId}
              onChange={(e) => setCategoriaId(e.target.value)}
              required
            >
              <option value="">Selecciona la categoría</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>Imagen:</span>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.gif,.webp"
              onChange={handleImagenChange}
            />
          </label>

          <div className="form-buttons">
            <button type="submit" className="btn-primary">
              Actualizar
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => router.push("/videojuegos")}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
