"use client";

import { useState } from "react";
import { useRouter } from "next/navigation"; // Importar router
import "../styles/login.css";

export default function LoginPage() {
  const router = useRouter(); // Hook de navegación
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        alert("Login exitoso");

        // 🔽 Redirigir a /videojuegos
        router.push("/videojuegos");
      } else {
        alert(data.error || "Error al iniciar sesión");
      }
    } catch (err) {
      alert("Error de conexión");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="title">
          ninten<span>games</span>
        </h1>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Correo Electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Ingresar</button>
        </form>
      </div>
    </div>
  );
}
