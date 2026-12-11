import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { ejercicios } from "../data/ejercicios";

const ejercicio = ejercicios.find((e) => e.id === 9);

const tareasIniciales = [
  { id: 1, texto: 'Sacar la basura', completada: false },
  { id: 2, texto: 'Comprar leche', completada: false },
  { id: 3, texto: 'Terminar el ejercicio de JavaScript', completada: false },
  { id: 4, texto: 'Regar las plantas', completada: false },
  { id: 5, texto: 'Responder correos pendientes', completada: false },
  { id: 6, texto: 'Ir al gimnasio', completada: false },
  { id: 7, texto: 'Llamar al dentista', completada: false },
  { id: 8, texto: 'Leer 20 páginas', completada: false },
  { id: 9, texto: 'Preparar la cena', completada: false },
];

export default function Ejercicio9() {
  const [tareas, setTareas] = useState(
    () => JSON.parse(localStorage.getItem('tareas')) ?? tareasIniciales
  );
  const [texto, setTexto] = useState("");

  useEffect(() => {
    localStorage.setItem('tareas', JSON.stringify(tareas));
  }, [tareas]);

  function agregarTarea() {
    setTareas([...tareas, { id: Date.now(), texto: texto.trim(), completada: false }]);
    setTexto("");
  }

  function cambiarCompletada(id) {
    setTareas(tareas.map((tarea) =>
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    ));
  }

  function limpiarCompletadas() {
    setTareas(tareas.filter((tarea) => !tarea.completada));
  }

  return (
    <Layout
        ejercicio={ejercicio.id}
        titulo={ejercicio.titulo}
        descripcion={ejercicio.enunciado}>

      <div className="nueva-tarea">
        <input
          type="text"
          placeholder="Nueva tarea"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <button onClick={agregarTarea} disabled={texto.trim() === ""}>Agregar</button>
      </div>

      <ul className="lista lista-tareas">
        {tareas.map((tarea) => (
          <li key={tarea.id} className="tarea">
            <input
              type="checkbox"
              id={`tarea-${tarea.id}`}
              checked={tarea.completada}
              onChange={() => cambiarCompletada(tarea.id)}
            />
            <label
              htmlFor={`tarea-${tarea.id}`}
              style={{ textDecoration: tarea.completada ? "line-through red" : "none" }}>
              {tarea.texto}
            </label>
          </li>
        ))}
      </ul>
      <button className="limpiar" onClick={limpiarCompletadas}>Limpiar tareas</button>

    </Layout>
  )
}
