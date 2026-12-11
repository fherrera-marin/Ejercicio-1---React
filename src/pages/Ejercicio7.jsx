import { useState } from "react";
import Layout from "../components/Layout";
import { ejercicios } from "../data/ejercicios";
import { generarPassword } from "../utils/funciones";

const ejercicio = ejercicios.find((e) => e.id === 7);

export default function Ejercicio7() {
  const [longitud, setLongitud] = useState("");
  const [resultado, setResultado] = useState("");

  function handleGenerar() {
    // Un campo vacío se convierte en 0, así que también da error
    if (Number(longitud) < 4) {
      setResultado("La longitud debe ser mayor o igual a 4");
      return;
    }
    setResultado(generarPassword(Number(longitud)));
  }

  return (
    <Layout
        ejercicio={ejercicio.id}
        titulo={ejercicio.titulo}
        descripcion={ejercicio.enunciado}>

      <input
        type="number"
        placeholder="Longitud de la contraseña"
        value={longitud}
        onChange={(e) => setLongitud(e.target.value)}
      />
      <p id="resultado">{resultado}</p>
      <button onClick={handleGenerar}>Generar contraseña</button>

    </Layout>
  )
}
