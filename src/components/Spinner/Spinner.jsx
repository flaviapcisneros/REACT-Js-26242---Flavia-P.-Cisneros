// COMPONENTE REUTILIZABLE DE CARGA, lo creo para no instalar lo de boostrap :)
import "./Spinner.css";

export const Spinner = () => {
    return (
        <div className="spinner-container">
            <div className="spinner-icon"></div>
            <p>Cargando...</p>
        </div>
    );
};