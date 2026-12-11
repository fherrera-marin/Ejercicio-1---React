import { useState } from "react";
import Layout from "../components/Layout";
import { ejercicios } from "../data/ejercicios";

const ejercicio = ejercicios.find((e) => e.id === 4);

const alimentos = [
  'Tomate', 'Cebolla', 'Ajo', 'Pimiento rojo', 'Zanahoria',
  'Calabacín', 'Berenjena', 'Espinaca', 'Lechuga', 'Patata',
  'Champiñón', 'Aguacate', 'Limón', 'Perejil', 'Albahaca',
  'Queso parmesano', 'Huevo', 'Pollo', 'Arroz', 'Garbanzos',
];

export default function Ejercicio4() {
  const [texto, setTexto] = useState("");

  const coincidencias = alimentos.filter((alimento) =>
    alimento.toLowerCase().includes(texto.toLowerCase())
  );

  return (
    <Layout
        ejercicio={ejercicio.id}
        titulo={ejercicio.titulo}
        descripcion={ejercicio.enunciado}>

      <input
        type="text"
        className="buscador"
        placeholder="Buscar ingrediente..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      {coincidencias.length > 0 ? (
        <ul className="lista alimentos">
          {coincidencias.map((alimento) => (
            <li key={alimento}>{alimento}</li>
          ))}
        </ul>
      ) : (
        <div className="lista noCoincide">
          <p>No hay coincidencias</p>
        </div>
      )}

    </Layout>
  )
}
