"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import "../styles/add.css";

export default function AddVideojuego() {
  const router = useRouter();

  const [titulo, setTitulo] = useState("");
  const [anio, setAnio] = useState("");
  const [consola, setConsola] = useState("");
  const [categoriaId, setCategoriaId] = useState("");
  const [imagen, setImagen] = useState(null);
  const [preview, setPreview] = useState(null);

  const [plataformas, setPlataformas] = useState([]);
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    const obtenerPlataformas = async () => {
      try {
        const res = await fetch("/api/platforms");
        const data = await res.json();
        setPlataformas(data);
      } catch (error) {
        console.error("Error al obtener plataformas:", error);
      }
    };

    const obtenerCategorias = async () => {
      try {
        const res = await fetch("/api/categories");
        const data = await res.json();
        setCategorias(data);
      } catch (error) {
        console.error("Error al obtener categorías:", error);
      }
    };

    obtenerPlataformas();
    obtenerCategorias();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImagen(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!titulo || !anio || !consola || !categoriaId || !imagen) {
      alert("⚠️ Todos los campos son obligatorios");
      return;
    }

    const formData = new FormData();
    formData.append("titulo", titulo);
    formData.append("anio", anio);
    formData.append("consola", consola);
    formData.append("categoriaId", categoriaId);
    formData.append("imagen", imagen);

    try {
      const res = await fetch("/api/games", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        alert("✅ Videojuego registrado correctamente");
        router.push("/videojuegos");
      } else {
        const err = await res.json();
        alert(`❌ Error: ${err.error || "No se pudo registrar"}`);
      }
    } catch (error) {
      console.error("Error al registrar videojuego:", error);
      alert("❌ Error de conexión con el servidor");
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h1>Adicionar VideoJuego</h1>

        {/* Imagen redonda */}
        <div className="preview-container">
          <img
            src={preview || "/placeholder.png"}
            alt="Vista previa"
            className="preview-image"
          />
        </div>

        <form onSubmit={handleSubmit} className="form-styled">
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
              onChange={handleImageChange}
              required
            />
          </label>

          <div className="form-buttons">
            <button type="submit" className="btn-primary">
              Guardar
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
