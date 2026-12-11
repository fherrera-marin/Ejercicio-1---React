import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { ejercicios } from "../data/ejercicios";

const ejercicio = ejercicios.find((e) => e.id === 6);

function dosDigitos(numero) {
  return String(numero).padStart(2, "0");
}

export default function Ejercicio6() {
  const [segundosTotales, setSegundosTotales] = useState(0);
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    if (!activo) return;

    const intervalo = setInterval(() => {
      setSegundosTotales((segundos) => segundos + 1);
    }, 1000);

    // Se ejecuta al pausar y al salir de la página
    return () => clearInterval(intervalo);
  }, [activo]);

  function reiniciar() {
    setActivo(false);
    setSegundosTotales(0);
  }

  const horas = Math.floor(segundosTotales / 3600);
  const minutos = Math.floor((segundosTotales % 3600) / 60);
  const segundos = segundosTotales % 60;

  return (
    <Layout
        ejercicio={ejercicio.id}
        titulo={ejercicio.titulo}
        descripcion={ejercicio.enunciado}>

      <div className="contador">
        <span className="contador__horas">{dosDigitos(horas)}</span>
        <span className="contador__minutos">{dosDigitos(minutos)}</span>
        <span className="contador__segundos">{dosDigitos(segundos)}</span>
        <span className="contador__descripcion">Horas</span>
        <span className="contador__descripcion">Minutos</span>
        <span className="contador__descripcion">Segundos</span>
      </div>

      <div className="botones">
        <button className="botones__iniciar" aria-label="Iniciar" onClick={() => setActivo(true)}>
          <svg><use href="./icons.svg#play-icon"></use></svg>
        </button>
        <button className="botones__pausar" aria-label="Pausar" onClick={() => setActivo(false)}>
          <svg><use href="./icons.svg#pause-icon"></use></svg>
        </button>
        <button className="botones__reiniciar" aria-label="Reiniciar" onClick={reiniciar}>
          <svg><use href="./icons.svg#reset-icon"></use></svg>
        </button>
      </div>

    </Layout>
  )
}
