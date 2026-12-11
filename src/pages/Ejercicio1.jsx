import { useEffect } from "react";
import Layout from "../components/Layout";
import { ejercicios } from "../data/ejercicios";
import { colorAleatorio } from "../utils/funciones";

const ejercicio = ejercicios.find((e) => e.id === 1);

export default function Ejercicio1() {

  function cambiarColor (){
    document.body.style.backgroundColor = colorAleatorio()
  }

  // Al salir de la página se recupera el fondo original
  useEffect(() => {
    return () => {
      document.body.style.backgroundColor = ''
    }
  }, [])

  return (
    <Layout
        ejercicio={ejercicio.id} 
        titulo={ejercicio.titulo}
        descripcion={ejercicio.enunciado}>
    <button className="palpitante" onClick={cambiarColor}>Cambiar color</button>
    
    </Layout>

  )
}
