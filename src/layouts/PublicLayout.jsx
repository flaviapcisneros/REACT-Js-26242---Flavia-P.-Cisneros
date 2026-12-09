import { Footer } from "../components/Footer/Footer"
import { Header } from "../components/Header/Header"
import { Outlet } from "react-router-dom"


//se renderiza el componente que se encuentra en la ruta actual, outlet es Ccomo un children , es el hueco a llenar las rutA QUE PASEN Po ESE LAOUT PUBLICO
export const PublicLayout = () => {
    return (
    <>
        <Header />
        <main>
            <Outlet />
        </main>
        <Footer/>
    </>);
     
}

