import Layout from "../components/Layout";
import { ejercicios } from "../data/ejercicios";
import { useState } from "react";
import { useEffect } from "react";


const ejercicio = ejercicios.find((e) => e.id === 3);

export default function Ejercicio3() {

  const [lista, setLista] = useState(()=>JSON.parse(localStorage.getItem('elementos'))|| [])
  const [elemento, setElemento]=useState("");

  function handleTextInput(e){
    setElemento(e.target.value)
  }

  function agregarElemento (){
    setLista([...lista, elemento])
    setElemento("")
  }

 function eliminarElemento(indexBorrar) {
  setLista(lista.filter((elem, index) => index !== indexBorrar))
}


  useEffect(() => {
  localStorage.setItem('elementos', JSON.stringify(lista))
  }, [lista])


  return (
    <Layout ejercicio={ejercicio.id} titulo={ejercicio.titulo} descripcion={ejercicio.enunciado}>

      <input type="text" placeholder="Agregar Elemento" value={elemento} onChange={handleTextInput}/>
      
      <button 
        className="palpitante" 
        onClick={agregarElemento}
        disabled={elemento.trim() === ""}>
          
          Agregar
        
      </button>

      <ul className="lista">
        {lista.map((elem, index)=>(
          <li key={index}>
            {elem}
            <button className="liButton"  key={index} onClick={() => eliminarElemento(index)}>X</button>
          </li>
        ))}
      </ul>

    </Layout>

  )
}
