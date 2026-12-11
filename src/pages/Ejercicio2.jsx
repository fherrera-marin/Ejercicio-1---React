import Layout from "../components/Layout";
import { ejercicios } from "../data/ejercicios";
import { useState } from "react";
import { useEffect } from "react";

const ejercicio = ejercicios.find((e) => e.id === 2);

export default function Ejercicio2() {
  const [count,setCount]=useState(() => Number(localStorage.getItem('clics')) || 0)

  function aumentarContador(){
    setCount(count+1)
  }

  useEffect(() => {
  localStorage.setItem('clics', count)}, [count])

  return (
    <Layout
        ejercicio={ejercicio.id} 
        titulo={ejercicio.titulo}
        descripcion={ejercicio.enunciado}>
    <button className="palpitante" onClick={aumentarContador}>Contar Clics</button>
    <p>Clics: <span>{count}</span></p>
    
    </Layout>

  )
}
