
// Desestructuro las props que recibe el UI desde el Container.
// El Container (padre) administra los estados, hooks y la lógica.
// El UI (hijo) recibe los datos y funciones mediante props
// y los utiliza para representar la interfaz.
// Separar responsabilidades facilita el mantenimiento
// y permite reutilizar el componente visual.
import { ArrowBigLeftDash } from "lucide-react"


  export const ProductFormUI = ({ //props que vienen del container, todo esto se desesteuctura
    product,
    errors,
    loading,
    onChange,
    onFileChange,
    onSubmit,
    onBack,
    title,
    submitText,
}) => { 
    //el control lo tiene react con el estado de value, el name va a tomar el valor de diferentes input, se toman dinamicamente el valor cada variable. ej. name, price, description, category
    //el error lo llammamos de validateProduct que es la funcion que valida los datos del formulario y devuelve un objeto con los errores, y si no hay errores devuelve un objeto vacio, y si hay errores devuelve un objeto con los errores, y se lo pasamos al container que lo pasa al UI para que lo muestre, y el UI lo muestra en el span de error, y si no hay errores no se muestra nada
    return <section>
        <form className="product-form" onSubmit={onSubmit}>
            <div className="product-form-header">
                <button
                    type="button"
                    className="btn-back"
                    onClick={onBack}
                >
                <ArrowBigLeftDash size={16}/>
                 Volver
                </button>

                <h2>{title}</h2>
            </div>

            <div>
                <label>Nombre:</label>
                <input
                    type="text"
                    name="name"
                    value={product.name}
                    onChange={onChange}
                />
                {errors.name && <span className="error">{errors.name}</span>}
            </div>

            <div>
                <label>Precio:</label>
                <input
                    type="number"
                    name="price"
                    value={product.price}
                    onChange={onChange}
                    min="0"
                />
                {errors.price && <p className="error">{errors.price}</p>}
            </div>

            <div>
                <label>Categoría:</label>
                <input
                    type="text"
                    name="category"
                    value={product.category}
                    onChange={onChange}
                />
                {errors.category && <span className="error">{errors.category}</span>} 
            </div>

            <div>
                <label>Descripción:</label>
                <textarea
                    name="description"
                    value={product.description}
                    onChange={onChange}
                />
                {errors.description && <p className="error">{errors.description}</p>}
            </div>

            <div>
                <label>Image:</label>
                {/* Si el producto tiene una imagen cargada, la mostramos */}
                {product.image && (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="product-image-preview"
                    />
                )};
                
                <input
                    type="file"
                    accept="image/*"
                    onChange={onFileChange}
                />
                {errors.file && <p className="error">{errors.file}</p>}
            </div>

            <button className="btn bg-primary" type="submit" disabled={loading}>
                {loading ? "Guardando..." : submitText}
            </button>

            {errors.general && <p className="error">{errors.general}</p>}
        </form>
    </section>
}