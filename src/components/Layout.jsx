import Header from './Header.jsx'
import Footer from './Footer.jsx'

export default function Layout({titulo, subtitulo, descripcion, ejercicio, children}){
    return(
        <>
        <Header titulo={titulo} subtitulo={subtitulo} descripcion={descripcion}></Header>
        <div className="divisor"></div>
        <div className="container container--main">
            <main data-ejercicio={ejercicio}>{children}</main>
            <Footer></Footer>
        </div>
        </>
    )
}