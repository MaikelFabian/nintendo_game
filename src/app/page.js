// src/app/page.js
import { redirect } from "next/navigation";

export default function Home() {
  // Apenas se carga la raíz ("/"), redirige a "/login"
  redirect("/login");
}
