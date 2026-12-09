import { useParams, useNavigate } from "react-router-dom"; // Permite obtener el ID desde la URL y navegar a otra ruta.
import { useState, useEffect } from "react"; // Permite manejar estados y ejecutar efectos.
import { ProductFormUI } from "./ProductFormUI"; // Componente visual del formulario reutilizable.
import { validateProduct } from "../../../utils/validateProduct";// Funciones para validar los datos 
import { uploadImage } from "../../../services/uploadImage"; // Funciones para subir imágenes.
// Funciones para buscar y actualizar productos en Firebase.
import {
  getProductById,
  updateProduct,
} from "../../../services/productsServices";


export const ProductFormContainerDual = () => {
  // Recuperamos el ID del producto desde la URL.
    const { id } = useParams();
  // Nos permite navegar a otra ruta.
    const navigate = useNavigate();
  // Controla si el formulario está cargando o guardando.
    const [loading, setLoading] = useState(false);
// Almacena los errores de validación.
    const [errors, setErrors] = useState({});
// Guarda la nueva imagen seleccionada, si el usuario decide cambiarla.
    const [file, setFile] = useState(null);
// Almacena los datos del producto que vamos a editar.
    const [product, setProduct] = useState({
        name: "",
        price: "",
        category: "",
        description: "",
        image: "",
    });

    useEffect(() => {
  // Función para buscar el producto por su ID.
  const fetchProduct = async () => {
    try {
      // Consultamos Firebase y esperamos la respuesta.
        const data = await getProductById(id);
      // Si encontramos el producto, cargamos sus datos.
        if (data) {
        setProduct(data);
        }
    } catch (error) {
      console.error("Error al obtener el producto:", error);
      setErrors({ general: "No se pudo cargar el producto." });
     }
    };
  // Ejecutamos la búsqueda.
      fetchProduct();
}, [id]);

    // Captura los cambios realizados en los campos del formulario.
    const handleChange = (e) => {
        // Extraemos el nombre del campo y su nuevo valor.
        const { name, value } = e.target;
        // Actualizamos el estado del producto conservando los demás datos.
        setProduct({ ...product, [name]: value });
    };

   // Captura la imagen seleccionada por el usuario.
    const handleFileChange = (e) => {
        // Obtiene el primer archivo seleccionado.
        const file = e.target.files[0] || null;
        // Guarda el archivo en el estado.
        setFile(file);  
    };

    // Gestiona el envío del formulario y la actualización del producto.
    const handleSubmit = async (e) => {
        // Evita que el formulario se envíe de la manera tradicional.
        e.preventDefault();
        // Limpiamos los errores anteriores.
        setErrors({});
        // Indicamos que comenzó el proceso de actualización.
        setLoading(true);
        // Validamos los datos del producto y el archivo seleccionado.
        const validationErrors = validateProduct({ ...product, file });

        // Comprobamos si existen errores de validación.
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setLoading(false);
            return;
        } 
        
        try {
            // Si seleccionamos una imagen nueva, la subimos a ImgBB.
            // Si no, conservamos la URL de la imagen original.
            const imageUrl = file
                ? await uploadImage(file)
                 : product.image;
            // Construimos el objeto con los datos actualizados.
            const productData = {
                ...product,
                price: Number(product.price),
                image: imageUrl,
            };
            // Enviamos los datos actualizados a Firebase.
            await updateProduct(id, productData);
            // Una vez actualizado, volvemos al listado de productos.
            navigate(`/admin/products/success/${id}/edit`, { replace: true });
        } catch (error) {
            console.error("Error al actualizar el producto:", error);
            setErrors({ general: error.message });
        } finally {
            setLoading(false);
        }
      
    };

    // Renderizamos el formulario y le pasamos los datos y funciones.
    return (
        <ProductFormUI
            product={product}
            errors={errors}
            loading={loading}
            onChange={handleChange}
            onFileChange={handleFileChange}
            onSubmit={handleSubmit}
            onBack={() => navigate("/admin/dashboard")}
            title="Modificar Producto"
            submitText="Actualizar"
        />
    );
};