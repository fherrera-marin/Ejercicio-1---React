import { Link } from 'react-router'


export default function Header({titulo, subtitulo, descripcion}){
    return(
        <header>
            <div className="container">
                <span>React</span>
                <h1>{titulo}</h1>
                {subtitulo && <h2>{subtitulo}</h2>}
                <p>{descripcion}</p>
                <Link to="/">
                    <img src="./img/logo.png" alt="logo" />
                </Link>

            </div>
        </header>
    )
}