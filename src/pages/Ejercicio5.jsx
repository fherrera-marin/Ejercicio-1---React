import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { ejercicios } from "../data/ejercicios";
import { calcular } from "../utils/funciones";

const ejercicio = ejercicios.find((e) => e.id === 5);

const numeros = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
const operaciones = ['X', '/', '+', '-'];

export default function Ejercicio5() {
  const [operacion, setOperacion] = useState("");
  const [error, setError] = useState("");

  // Vacía o terminada en símbolo: todavía falta un número
  const faltaNumero = operacion === "" || operacion.endsWith(" ");

  function introducirNumero(numero) {
    setError("");
    setOperacion(operacion + numero);
  }

  function introducirSimbolo(simbolo) {
    if (faltaNumero) return;
    setOperacion(`${operacion} ${simbolo} `);
  }

  function mostrarResultado() {
    if (faltaNumero) return;

    const resultado = calcular(operacion);
    if (Number.isFinite(resultado)) {
      setOperacion(String(resultado));
    } else {
      setOperacion("");
      setError("Error");
    }
  }

  function limpiar() {
    setOperacion("");
    setError("");
  }

  // Sin array de dependencias: el listener siempre usa la operación actual
  useEffect(() => {
    function handleTecla(event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const tecla = event.key === "*" ? "X" : event.key;

      if (numeros.includes(tecla)) {
        introducirNumero(tecla);
      } else if (operaciones.includes(tecla)) {
        event.preventDefault();
        introducirSimbolo(tecla);
      } else if (tecla === "=" || tecla === "Enter") {
        event.preventDefault();
        mostrarResultado();
      }
    }

    document.addEventListener("keydown", handleTecla);
    return () => document.removeEventListener("keydown", handleTecla);
  });

  return (
    <Layout
        ejercicio={ejercicio.id}
        titulo={ejercicio.titulo}
        descripcion={ejercicio.enunciado}>

      <div className="calculadora">
        <div className="calculadora__numeros">
          {numeros.map((numero) => (
            <button
              key={numero}
              className="numero"
              data-numero={numero}
              onClick={() => introducirNumero(numero)}>
              {numero}
            </button>
          ))}
        </div>

        <div className="calculadora__operaciones">
          {operaciones.map((simbolo) => (
            <button key={simbolo} className="operacion" onClick={() => introducirSimbolo(simbolo)}>
              {simbolo}
            </button>
          ))}
          <button className="operacion" onClick={mostrarResultado}>=</button>
          <button className="limpiar" onClick={limpiar}>CE</button>
        </div>

        <div className="calculadora__display">
          <p>{error || operacion || "Display"}</p>
        </div>
      </div>

    </Layout>
  )
}
