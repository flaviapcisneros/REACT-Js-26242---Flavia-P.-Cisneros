import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts, deleteProduct } from "../../../services/productsServices";
import "./ProductFormContainer.css";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import { Spinner } from "../../Spinner/Spinner";

export const ProductAdminListContainer = ({ onProductsCountChange }) => {
//uso un array vacio en useStates Porque getProducts() devuelve una lista de productos. Estado donde guardaremos los productos recuperados de Firestore
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
     // Permite navegar a otras rutas desde el componente
    const navigate = useNavigate();

//Hook que permite ejecutar efectos secundarios, como consultar datos de Firebase.
// 1.React monta el componente. 2.Se ejecuta el useEffect. 3.Se llama a fetchProducts(). 4.getProducts() consulta Firestore.
// 5.await espera la respuesta. 6.setProducts(data) guarda los productos en el estado. 7.React actualiza el componente porque cambió el estado.
    useEffect(() => {
    const fetchProducts = async () => {
        try {
            const data = await getProducts();
            setProducts(data);
            onProductsCountChange(data.length);
        } catch (error) {
            console.error("Error al obtener productos:", error);
            toast.error("No se pudieron cargar los productos.");
        }finally {
            setLoading(false);
        }
    };

    fetchProducts();

    }, []); //array de dependencias vacío

// FUNCIÓN PARA ELIMINAR EL PRODUCTO
// Recibe el ID del producto que queremos eliminar.
const deleteProductConfirmed = async (id) => {
    try {
        // 1. Eliminamos el producto de Firestore.
        // await espera a que Firebase confirme la eliminación.
        await deleteProduct(id);

        // 2. Actualizamos el estado para quitar el producto de la lista.
        setProducts((prevProducts) => {

            // Creamos una nueva lista sin el producto eliminado.
            const updatedProducts = prevProducts.filter(
                (product) => product.id !== id
            );

            // Le comunicamos al Dashboard la nueva cantidad de productos.
            onProductsCountChange(updatedProducts.length);

            // Devolvemos la lista actualizada para guardar en el estado.
            return updatedProducts;
        });

        // 3. Informamos que la eliminación fue exitosa.
        toast.success("¡Producto eliminado con éxito!");

    } catch (error) {
        // 4. Si ocurre un error, lo mostramos en la consola.
        console.error("No se pudo eliminar el producto:", error);

        // Informamos al usuario que no se pudo completar la operación.
        toast.error("Ocurrió un error al eliminar el producto.");
    }
};


    // FUNCIÓN PARA MOSTRAR LA CONFIRMACIÓN PERSONALIZADA
    // Recibe el ID del producto que el usuario quiere eliminar.
    const handleDelete = (id) => {

    // 1. Mostramos una notificación personalizada con dos opciones:
    // Cancelar la operación o confirmar la eliminación.
    toast(
        ({ closeToast }) => (

            // Contenedor del mensaje de confirmación.
            <div className="delete-confirm-toast">

                {/* Título de la confirmación */}
                <p className="delete-confirm-title">
                    ¿Eliminar este producto?
                </p>

                {/* Aclaramos que la acción no se puede deshacer */}
                <p className="delete-confirm-message">
                    Esta acción no se puede deshacer.
                </p>

                {/* Contenedor de los botones de acción */}
                <div className="delete-confirm-actions">

                    {/* BOTÓN CANCELAR */}
                    <button
                        className="delete-cancel-btn"
                        onClick={closeToast}
                    >
                        Cancelar
                    </button>

                    {/* BOTÓN ELIMINAR */}
                    <button
                        className="delete-accept-btn"
                        onClick={() => {

                            // Cerramos la notificación de confirmación.
                            closeToast();

                            // Ejecutamos la función que elimina el producto.
                            deleteProductConfirmed(id);
                        }}
                    >
                        Eliminar
                    </button>

                </div>
            </div>
        ),
        {
            // 2. Configuración de la notificación.

            autoClose: false, // Evita que desaparezca automáticamente.
            closeOnClick: false, // Evita cerrarla al hacer clic en su contenido.
            closeButton: false, // Oculta el botón de cierre predeterminado.
            draggable: false, // Evita que se pueda arrastrar para cerrarla.
        }
    );
};

    // handleEdit: manejará la edición
    const handleEdit = (id) => {
    // Acá irá la navegación al formulario
    navigate(`/admin/products/edit/${id}`);
    };

    return (
        <section>
            <div className="products-admin-list">
            {loading ? (
                <div className="loading-container">
                <Spinner />
                <p>Cargando productos...</p>
            </div>
            ) : products.length === 0 ? (
                <p>No hay productos cargados.</p>
            ) : (
                products.map((product) => (
                <article key={product.id} className="product-admin-card">

                <img
                    src={product.image}
                    alt={product.name}
                />

                {/* Información del producto */}
                <div className="product-admin-info">
                <h3>{product.name}</h3>
                <p>Categoría: {product.category}</p>
                <p>Precio: ${product.price}</p>
                </div>

                {/* Acciones de administración */}
                <div className="product-admin-actions">
                <button
                    className="admin-btn admin-btn-edit"
                    onClick={() => handleEdit(product.id)}
                >
                    <Pencil size={14} />
                    Modificar
                </button>

                <button
                    className="admin-btn admin-btn-delete"
                    onClick={() => handleDelete(product.id)}
                >
                    <Trash2 size={16} />
                    Eliminar
                </button>
                </div>

                </article>
            ))
    )}

            </div>
        </section>
    );
}