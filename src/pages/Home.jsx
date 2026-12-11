import Layout from "../components/Layout";
import { ejercicios } from "../data/ejercicios";
import { Link } from 'react-router'


export default function Home() {
  return (
    <Layout 
        titulo="Fernando Herrera Marin"
        subtitulo="Ejercicio 1 React"
        descripcion="Entrega de Ejercicios nº1 React">
        
        <ul>
            {ejercicios.map((ejercicio) =>(
                <li key={ejercicio.id} className="ejercicio">
                    <Link to={`/ejercicio-${ejercicio.id}`}>
                        <div>
                            <span className="numero">{String(ejercicio.id).padStart(2, '0')}</span>
                            <h3>{ejercicio.titulo}</h3>
                            <p>{ejercicio.descripcion}</p>
                        </div>
                    </Link>
                </li>
            ))}
        </ul>

    </Layout>

  )
}
