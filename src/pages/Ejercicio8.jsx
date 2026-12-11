import { useState } from "react";
import Layout from "../components/Layout";
import { ejercicios } from "../data/ejercicios";

const ejercicio = ejercicios.find((e) => e.id === 8);

export default function Ejercicio8() {
  const [texto, setTexto] = useState("");

  const caracteres = texto.replace(/\s/g, "").length;
  const palabras = texto.trim() === "" ? 0 : texto.trim().split(/\s+/).length;

  return (
    <Layout
        ejercicio={ejercicio.id}
        titulo={ejercicio.titulo}
        descripcion={ejercicio.enunciado}>

      <label htmlFor="parrafo">Escribe un párrafo:</label>
      <textarea
        id="parrafo"
        rows="10"
        cols="50"
        placeholder="Escribe aquí tu texto..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <p>Contador de caracteres: <span>{caracteres}</span> caracteres</p>
      <p>Contador de palabras: <span>{palabras}</span> palabras</p>

    </Layout>
  )
}
