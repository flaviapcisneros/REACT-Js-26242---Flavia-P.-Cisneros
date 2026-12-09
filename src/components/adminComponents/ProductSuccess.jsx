import  { Link, useParams, useLocation } from "react-router-dom";
import "./ProductSuccess.css";
import { Plus } from "lucide-react";

export const ProductSuccess = () => {

    const { id } = useParams(); //obtenemos el id del producto creado desde la url, que viene del router, y lo usamos para mostrarlo en el mensaje de exito
    const location = useLocation();
    // Identificamos si el producto fue actualizado.
    const isEdit = location.pathname.endsWith("/edit");

    return (
        <section className = "success-page">
            <div className="success-icon"> ✔ </div>

            <h2>
            {isEdit 
            ? "Producto actualizado con éxito"
            : "Producto cargado con éxito"}
            </h2>
            
            <p>
            {isEdit
            ? `El producto se actualizó correctamente con el ID: ${id}`
            : `El producto se registró correctamente con el ID: ${id}`}
            </p>

            <p>
            {isEdit
            ? "Podés volver al panel de administración para seguir gestionando tus productos."
            : "Podés cargar más productos haciendo clic en el botón."}
            </p>

            <div className ="success-actions"> 
                {<Link className="btn btn-secondary" to="/admin/dashboard">
                    Volver al panel de administración
                </Link>
                }

                {!isEdit && (
                <Link className="btn success-new-product" to="/admin/products/new">
                    <Plus size={18} />
                    Cargar otro producto
                </Link>
                )}

            </div>
                        
            </section>
        
    );


};