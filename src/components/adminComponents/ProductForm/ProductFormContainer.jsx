import {useNavigate} from "react-router-dom";
import {useState} from "react";
import {ProductFormUI} from "./ProductFormUI";
import {validateProduct} from "../../../utils/validateProduct";
import {uploadImage} from "../../../services/uploadImage";
import {createProduct} from "../../../services/productsServices";
import "./ProductFormContainer.css";

export const ProductFormContainer = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [file, setFile] = useState(null);
    const [product, setProduct] = useState({
        name: "",
        price: "",
        category: "",
        description: "",
    });
    //handle son las que manejan las cosas y los paso bajo las props product, errors, loading, onChange, onFileChange, onSubmit
    function handleChange(e) { 
        const {name, value} = e.target;
        setProduct({...product, [name]: value});
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0] || null;
        setFile(file);
    };

    const handleSubmit = async (e) =>  {
        e.preventDefault();
        // prevenir comportamiento por defecto del formulario, que es recargar la página
        setErrors({}); // limpiar errores previos
        setLoading(true);

        // Validar inputs, 
        const validationErrors = validateProduct({...product, file});
        //si el objeto tiene claves eñ retorno es un array por eso el .length, evalua la longitud del array de claves, si es mayor a 0 hay errores, si es 0 no hay errores
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setLoading(false);
            return;
        }

        try {
            //subir imagen a imgbb
            const imageUrl = await uploadImage(file); //subir imagen a imgbb y obtener la url, le pasasmos el estado file que contiene el archivo de imagen, la funcion uploadImage devuelve la url de la imagen subida a imgbb
         
           //armar estructira de producto con la url de la imagen y los datos del formulario
            const productData = {
                ...product,
                price: Number(product.price), //convertir a number porque el input devuelve un string, la sobreescribo
                image: imageUrl,
            };

            //subir el alta
            const id = await createProduct(productData); //llamamos a la funcion createProduct que esta en productsServices, le pasamos el objeto productData que contiene los datos del formulario y la url de la imagen, y nos devuelve el id del producto creado

            //vaciar el formulario 
            setProduct({
                name: "",
                price: "",
                category: "",
                description: "",
            }); // vacia campos del formulario
            setFile(null); //vaciar el estado file para que no quede la imagen cargada
            setLoading(false); //desactivar el loading

            //redirigir a la página de éxito, el replace: true es para que no se pueda volver atrás con el botón de atrás del navegador, y le pasamos el id del producto creado para mostrarlo en la página de éxito
            navigate(`/admin/products/success/${id}`, {replace: true}); //redirigir a la página de éxito, le pasamos el id del producto creado para mostrarlo en la página de éxito, y el replace: true para que no se pueda volver atrás con el botón de atrás del navegador
        } catch (error) {
            setErrors({ general: error.message }); //cualquier error que ocurra en el try lo atrapamos y lo mostramos en el formulario, por ejemplo si falla la subida de la imagen o la creación del producto
        } finally {
            setLoading(false);
        }               

    };

     
    return (
        <ProductFormUI
            product={product}
            errors={errors}
            loading={loading}
            onChange={handleChange}
            onFileChange={handleFileChange}
            onSubmit={handleSubmit}
            onBack={() => navigate("/admin/dashboard")}
            title="Agregar Producto"
            submitText="Guardar"                  
        />
    );
};